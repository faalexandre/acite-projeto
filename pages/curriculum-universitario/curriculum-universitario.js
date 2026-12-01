'use strict';

const courseRows = document.querySelector('#course-rows');
const activityRows = document.querySelector('#activity-rows');
const courseTemplate = document.querySelector('#course-row-template');
const activityTemplate = document.querySelector('#activity-row-template');
const creditsToggle = document.querySelector('#credits-toggle');
const signatorySelect = document.querySelector('#academic-signatory');

const photoConsent = document.querySelector('#student-photo-consent');
const photoInput = document.querySelector('#student-photo-input');
const photoPreview = document.querySelector('#student-photo-preview');
const photoPlaceholder = document.querySelector('#student-photo-placeholder');
const photoStatus = document.querySelector('#student-photo-status');
const removePhotoButton = document.querySelector('#remove-student-photo');
let studentPhotoUrl = '';

photoConsent.addEventListener('change', () => {
  photoInput.disabled = !photoConsent.checked;
  if (!photoConsent.checked) clearStudentPhoto();
});

function clearStudentPhoto() {
  if (studentPhotoUrl) URL.revokeObjectURL(studentPhotoUrl);
  studentPhotoUrl = '';
  photoInput.value = '';
  photoPreview.removeAttribute('src');
  photoPreview.hidden = true;
  photoPlaceholder.hidden = false;
  removePhotoButton.hidden = true;
  photoStatus.textContent = '';
}

photoInput.addEventListener('change', () => {
  const file = photoInput.files?.[0];
  clearStudentPhoto();
  if (!file) return;
  if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 8 * 1024 * 1024) {
    photoInput.value = '';
    photoStatus.textContent = 'Selecione uma imagem JPG ou PNG até 8 MB.';
    return;
  }
  studentPhotoUrl = URL.createObjectURL(file);
  photoPreview.src = studentPhotoUrl;
  photoPreview.hidden = false;
  photoPlaceholder.hidden = true;
  removePhotoButton.hidden = false;
  photoStatus.textContent = 'Fotografia pronta para incluir no currículo impresso.';
});

removePhotoButton.addEventListener('click', clearStudentPhoto);

function bindImagePreview(inputId, imageId, placeholderId, statusId, kind) {
  const input = document.querySelector(`#${inputId}`);
  const image = document.querySelector(`#${imageId}`);
  const placeholder = document.querySelector(`#${placeholderId}`);
  const status = document.querySelector(`#${statusId}`);
  let objectUrl = '';

  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = '';
    image.hidden = true;
    image.removeAttribute('src');
    placeholder.hidden = false;
    status.textContent = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      input.value = '';
      status.textContent = 'Selecione um ficheiro de imagem válido.';
      return;
    }
    objectUrl = URL.createObjectURL(file);
    image.src = objectUrl;
    image.hidden = false;
    placeholder.hidden = true;
    status.textContent = `${kind} carregado para pré-visualização nesta sessão.`;
  });
}

bindImagePreview('signature-input', 'signature-image', 'signature-placeholder', 'signature-status', 'Assinatura');
bindImagePreview('stamp-input', 'stamp-image', 'stamp-placeholder', 'stamp-status', 'Carimbo');

signatorySelect.addEventListener('change', () => {
  const selected = signatorySelect.selectedOptions[0];
  document.querySelector('[name="academic-officer"]').value = selected.dataset.name || '';
  document.querySelector('[name="officer-role"]').value = selected.dataset.role || '';
});

const supervisorSelect = document.querySelector('#supervisor-select');
const supervisorOtherField = document.querySelector('#supervisor-other-field');
const supervisorOtherInput = document.querySelector('#supervisor-other');
supervisorSelect.addEventListener('change', () => {
  const customName = supervisorSelect.value === 'outro';
  supervisorOtherField.hidden = !customName;
  supervisorOtherInput.required = customName;
  supervisorOtherInput.disabled = !customName;
  if (!customName) supervisorOtherInput.value = '';
});
supervisorOtherInput.disabled = true;

const courseSelect = document.querySelector('#official-course');
const courseNameField = document.querySelector('#official-course-name-field');
const courseNameInput = document.querySelector('#official-course-name');
courseSelect.addEventListener('change', () => {
  const needsOfficialName = ['mestrado', 'especializacao', 'outro'].includes(courseSelect.value);
  courseNameField.hidden = !needsOfficialName;
  courseNameInput.required = needsOfficialName;
  courseNameInput.disabled = !needsOfficialName;
  if (!needsOfficialName) courseNameInput.value = '';
});
courseNameInput.disabled = true;

function appendRow(container, template, focus = true) {
  const row = template.content.firstElementChild.cloneNode(true);
  container.append(row);
  if (focus) row.querySelector('input, select').focus();
}

function fieldValue(row, name) {
  return row.querySelector(`[data-field="${name}"]`).value.trim();
}

function updateTotals() {
  const completed = [...courseRows.querySelectorAll('tr')].filter((row) =>
    fieldValue(row, 'name') && fieldValue(row, 'status') === 'Aprovado'
  );
  const hours = completed.reduce((total, row) => {
    const value = Number(fieldValue(row, 'hours'));
    return total + (Number.isFinite(value) && value > 0 ? value : 0);
  }, 0);
  const grades = completed
    .map((row) => Number(fieldValue(row, 'grade')))
    .filter((grade) => Number.isFinite(grade) && grade >= 0 && grade <= 20);
  const average = grades.length
    ? (grades.reduce((total, grade) => total + grade, 0) / grades.length).toFixed(2)
    : '—';

  document.querySelector('#completed-units').textContent = String(completed.length);
  document.querySelector('#completed-hours').textContent = `${hours} h`;
  document.querySelector('#final-average').textContent = average;
  document.querySelector('#total-hours').textContent = String(hours);
  document.querySelector('#total-units').textContent = String(completed.length);
  document.querySelector('#average-summary').textContent = average;
}

document.querySelector('#add-course').addEventListener('click', () => {
  appendRow(courseRows, courseTemplate);
});
document.querySelector('#add-activity').addEventListener('click', () => {
  appendRow(activityRows, activityTemplate);
});

for (const [container, recalculate] of [[courseRows, true], [activityRows, false]]) {
  container.addEventListener('click', (event) => {
    const removeButton = event.target.closest('.remove-row');
    if (!removeButton) return;
    removeButton.closest('tr').remove();
    if (recalculate) updateTotals();
  });
  if (recalculate) {
    container.addEventListener('input', updateTotals);
    container.addEventListener('change', updateTotals);
  }
}

creditsToggle.addEventListener('change', () => {
  document.body.classList.toggle('credits-enabled', creditsToggle.checked);
});
document.querySelector('#print-document').addEventListener('click', () => {
  updateTotals();
  window.print();
});

appendRow(courseRows, courseTemplate, false);
appendRow(activityRows, activityTemplate, false);
