/* ============================================================
   ACITE — Cursos e Formações
   cursos.js
   ============================================================ */


/* ------------------------------------------------------------
   1. MENU MÓVEL
   ------------------------------------------------------------ */
(function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const siteHeader = document.querySelector('.site-header');
  const mq = window.matchMedia('(max-width: 640px)');

  function closeMobileMenu() {
    siteHeader.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.querySelector('i').className = 'fa-solid fa-bars';
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = siteHeader.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuToggle.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  /* Fecha ao clicar num link do menu */
  siteHeader.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* Fecha com Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* Fecha ao sair do breakpoint móvel */
  mq.addEventListener('change', e => {
    if (!e.matches) closeMobileMenu();
  });
})();


/* ------------------------------------------------------------
   2. DADOS DOS PROGRAMAS
   ------------------------------------------------------------ */
/*
  Cada entrada contém:
    category   — rótulo de nível de formação (página esquerda)
    title      — título principal do livro
    icon       — emoji decorativo em fundo
    desc       — parágrafo descritivo (página esquerda)
    chapter    — rótulo do capítulo (canto superior direito)
    pageNum    — número de página fictício
    ctaHref    — URL do botão "Candidatar-se"
    programs   — array de { name, detail, badge?, badgeClass? }
                 badgeClass: 'red' | 'blue' | 'gold' | '' (navy por defeito)
*/
const BOOK_DATA = {
  doutoramento: {
    category: 'Pós-graduação · Nível 8',
    title:    'Doutoramento',
    icon:     '📜',
    desc:     'Os programas de doutoramento da ACITE formam investigadores e especialistas de alto nível nos domínios da segurança, do direito e dos estudos estratégicos.',
    chapter:  'Programas de Doutoramento',
    pageNum:  'p. 8',
    ctaHref:  '../candidatura/index.html?curso=doutoramentos',
    programs: [
      {
        name:       'Direito e Segurança',
        detail:     '3–4 anos · Investigação · Tempo inteiro',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Estudos Estratégicos e de Segurança',
        detail:     '3–4 anos · Investigação · Tempo inteiro',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
    ],
  },

  mestrado: {
    category: 'Pós-graduação · Nível 7',
    title:    'Mestrado',
    icon:     '🎓',
    desc:     'Os mestrados da ACITE combinam rigor académico e aplicação prática, formando quadros especializados capazes de responder aos desafios das organizações contemporâneas.',
    chapter:  'Programas de Mestrado',
    pageNum:  'p. 12',
    ctaHref:  '../candidatura/index.html?curso=mestrados',
    programs: [
      {
        name:       'Gestão de Empresas',
        detail:     '2 anos · Tempo inteiro ou parcial',
        badge:      'Novo',
        badgeClass: 'red',
      },
      {
        name:       'Administração Pública',
        detail:     '2 anos · Modalidade mista',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Direito e Gestão',
        detail:     '2 anos · Tempo inteiro',
        badge:      'Pleno',
        badgeClass: '',
      },
      {
        name:       'Ciências da Educação',
        detail:     '2 anos · Pós-laboral',
        badge:      'Novo',
        badgeClass: 'red',
      },
      {
        name:       'Comunicação e Média',
        detail:     '18 meses · Modalidade mista',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
    ],
  },

  especializacao: {
    category: 'Formação Avançada · Nível 6–7',
    title:    'Especialização',
    icon:     '📖',
    desc:     'As especializações da ACITE são concebidas para profissionais que pretendem aprofundar competências numa área específica, com programas intensivos e aplicados.',
    chapter:  'Programas de Especialização',
    pageNum:  'p. 20',
    ctaHref:  '../candidatura/index.html?curso=especializacoes',
    programs: [
      {
        name:       'Gestão de Recursos Humanos',
        detail:     '1 ano · Pós-laboral',
        badge:      'Novo',
        badgeClass: 'red',
      },
      {
        name:       'Gestão Financeira',
        detail:     '1 ano · Pós-laboral',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Liderança e Gestão de Equipas',
        detail:     '1 ano · Modalidade mista',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Segurança e Defesa',
        detail:     '1 ano · Modalidade presencial',
        badge:      'Pleno',
        badgeClass: '',
      },
      {
        name:       'Marketing e Comunicação Digital',
        detail:     '1 ano · Pós-laboral',
        badge:      'Novo',
        badgeClass: 'red',
      },
    ],
  },

  linguas: {
    category: 'Línguas Estrangeiras',
    title:    'Cursos de Línguas',
    icon:     '🌐',
    desc:     'A ACITE oferece formação em línguas estrangeiras, essencial para a integração profissional e académica num contexto globalizado.',
    chapter:  'Programas de Línguas',
    pageNum:  'p. 28',
    ctaHref:  '../candidatura/index.html?curso=linguas',
    programs: [
      {
        name:       'Inglês — Níveis A1 a C1',
        detail:     'Presencial · Trimestral',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Francês — Níveis A1 a B2',
        detail:     'Presencial · Trimestral',
        badge:      'Aberto',
        badgeClass: 'blue',
      },
      {
        name:       'Espanhol — Níveis A1 a B1',
        detail:     'Pós-laboral · Trimestral',
        badge:      'Novo',
        badgeClass: 'red',
      },
      {
        name:       'Português para Estrangeiros',
        detail:     'Intensivo · Semestral',
        badge:      'Especial',
        badgeClass: 'gold',
      },
    ],
  },
};


/* ------------------------------------------------------------
   3. MODAL — LIVRO INTERATIVO
   ------------------------------------------------------------ */
(function initBookModal() {
  const backdrop   = document.getElementById('bookBackdrop');
  const closeBtn   = document.getElementById('bookCloseBtn');
  const progList   = document.getElementById('programsList');
  const bookCta    = document.getElementById('bookCta');

  /* Referências à página esquerda */
  const elCategory = document.getElementById('bookCategory');
  const elTitle    = document.getElementById('bookTitleLabel');
  const elDesc     = document.getElementById('bookDesc');
  const elBgIcon   = document.getElementById('bookBgIcon');

  /* Referências à página direita */
  const elPageNum  = document.getElementById('bookPageNum');
  const elChapter  = document.getElementById('bookChapter');

  /* Último elemento focado antes de abrir (para restaurar ao fechar) */
  let previousFocus = null;

  /* ——— Abre o livro ——— */
  function openBook(key) {
    const data = BOOK_DATA[key];
    if (!data) return;

    /* Preenche a página esquerda */
    elCategory.textContent = data.category;
    elTitle.textContent    = data.title;
    elDesc.textContent     = data.desc;
    elBgIcon.textContent   = data.icon;

    /* Preenche a página direita */
    elPageNum.textContent = data.pageNum;
    elChapter.textContent = data.chapter;
    bookCta.href          = data.ctaHref;

    /* Constrói a lista de programas */
    progList.innerHTML = data.programs.map(prog => {
      const badgeHTML = prog.badge
        ? `<span class="prog-badge${prog.badgeClass ? ' prog-badge--' + prog.badgeClass : ''}">${prog.badge}</span>`
        : '';

      return `
        <li>
          <span class="prog-name">${prog.name}</span>
          <span class="prog-detail">${prog.detail}</span>
          ${badgeHTML}
        </li>
      `;
    }).join('');

    /* Guarda o foco atual e abre */
    previousFocus = document.activeElement;
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    /* Passa o foco para o botão fechar (acessibilidade) */
    closeBtn.focus();
  }

  /* ——— Fecha o livro ——— */
  function closeBook() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';

    /* Restaura o foco no elemento que abriu o modal */
    if (previousFocus) {
      previousFocus.focus();
      previousFocus = null;
    }
  }

  /* ——— Ligações de eventos ——— */

  /* Botão fechar */
  closeBtn.addEventListener('click', closeBook);

  /* Clique fora do livro (no fundo escurecido) */
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeBook();
  });

  /* Tecla Escape fecha o livro */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeBook();
    }
  });

  /* Cards de formação — clique e teclado */
  document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => openBook(card.dataset.book));

    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBook(card.dataset.book);
      }
    });
  });
})();
