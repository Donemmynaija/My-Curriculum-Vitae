/* ==========================================================================
   Donemmynaija.js — Linked JavaScript for index.html
   Developed by Donemmynaija Software Development
   ========================================================================== */

const Donemmynaija_State = {
  activeFilter: 'all',
  printPreview: false,
  toastTimer: null,
  primaryEmail: 'adeyemie90@yahoo.com',
  activeCertId: null
};

const Donemmynaija_Certificates = {
  'torilo-2025': {
    issuer: 'Torilo Academy — Lagos, Nigeria',
    title: 'Certificate of Completion — Software Engineering',
    course: 'Full-Stack Software Development Mastery (NestJS, Frontend & Backend Web Development)',
    details: 'Completed intensive practical training in full-stack software engineering, modern frontend and backend architecture, and real-world application workflows.',
    image: '1001340582.jpg',
    meta: [
      'Date Issued: June 2025 / 28th November 2025',
      'Recipient: Emmanuel Kolawole Adeyemi'
    ]
  },
  'newhorizons-web-2016': {
    issuer: 'New Horizons Computer Learning Centers — Lagos, Nigeria',
    title: 'Diploma & Advanced Diploma in Web Design',
    course: 'Web Design & Development (HTML, XHTML, CSS, JavaScript, jQuery, PHP, MySQL, WordPress, Dreamweaver)',
    details: 'Completed structured coursework and practical lab assessments covering web markup, styling, client/server scripting, CMS setup, and relational database integration.',
    image: '1001340575.jpg',
    meta: [
      'Date Issued: February 2016',
      'Certificate Ref: NO. NHN 0117961'
    ]
  },
  'newhorizons-multi-2016': {
    issuer: 'New Horizons Computer Learning Centers — Lagos, Nigeria',
    title: 'Diploma in Multimedia',
    course: 'Multimedia & Graphic Design (Adobe Creative Suite & CorelDRAW)',
    details: 'Trained in visual communication, digital artwork, layout design, and multimedia production workflows.',
    image: '1001340574.jpg',
    meta: [
      'Date Issued: February 2016',
      'Certificate Ref: NO. NHN 0117955'
    ]
  },
  'newhorizons-comptia-2016': {
    issuer: 'New Horizons Computer Learning Centers — Lagos, Nigeria',
    title: 'CompTIA A+ Certification Training',
    course: 'Computer Hardware, Operating Systems & Systems Troubleshooting',
    details: 'Covered PC hardware assembly, diagnostics, operating system configuration, and foundational IT support.',
    image: '1001340573.jpg',
    meta: [
      'Date Issued: February 2016',
      'Certificate Ref: NO. NHN 0118015'
    ]
  },
  'jabu-2012': {
    issuer: 'Joseph Ayo Babalola University (JABU) — Ikeji-Arakeji, Osun State, Nigeria',
    title: 'B.Sc. Economics / Sociology & Leadership Training',
    course: 'Economics / Sociology & Centre for Leadership Development Training',
    details: 'Completed university studies alongside leadership development exercises focused on discipline, decorum, organizational behavior, and teamwork.',
    image: '',
    meta: [
      'Year: July 2012',
      'Institution: Joseph Ayo Babalola University'
    ]
  },
  'crawford-2010': {
    issuer: 'Crawford University — Ogun State, Nigeria',
    title: 'University Foundation Program',
    course: 'Pre-Degree / University Foundation Studies',
    details: 'Completed foundational academic coursework preparing for higher university degree studies.',
    image: '',
    meta: [
      'Year: July 2010',
      'Institution: Crawford University'
    ]
  },
  'brainfield-neco-2008': {
    issuer: 'Brainfield College, Meiran — Lagos, Nigeria',
    title: 'NECO Senior School Certificate & WASSCE Testimonial',
    course: 'Senior Secondary School Leaving Record (7 Credits in 7 Subjects)',
    details: 'Achieved 7 credits across 7 subjects including English Language, Mathematics, Economics, Commerce, Government, Biology, and Financial Accounting.',
    image: '1001340576.jpg',
    testimonialImage: '1001340577.jpg',
    meta: [
      'Year: June / July 2008',
      'Registration / Admission: BC/WA/08/055 | NECO Reg: 80903997IF'
    ]
  }
};

const Donemmynaija_StackData = [
  {
    category: 'languages',
    badge: 'Core Languages',
    title: 'Python, JavaScript & TypeScript',
    summary: 'Backend scripting, automation, full-stack web logic, dynamic UI interactions, and strongly typed application architecture.',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'jQuery', 'JSON', 'XML']
  },
  {
    category: 'languages',
    badge: 'Web & Query Languages',
    title: 'PHP, SQL, HTML5, XHTML & CSS3',
    summary: 'Server-side web workflows, relational database queries, semantic markup, and responsive modern stylesheets.',
    items: ['PHP', 'SQL', 'HTML5', 'XHTML', 'CSS3']
  },
  {
    category: 'frameworks',
    badge: 'Frameworks & UI',
    title: 'Django, Flask, NestJS, React & Tailwind',
    summary: 'Full-stack web frameworks, modular backend APIs, component interfaces, and utility-first responsive design systems.',
    items: ['Django', 'Flask', 'NestJS', 'Node.js', 'React', 'Tailwind CSS', 'Bootstrap', 'WordPress']
  },
  {
    category: 'databases',
    badge: 'Data & Cloud DevOps',
    title: 'MySQL, PostgreSQL, GitHub & Hosting',
    summary: 'Relational database persistence, 31+ GitHub repositories, cloud deployment, API testing, and hardware diagnostics.',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'GitHub (31+ Repos)', 'Vercel', 'cPanel', 'Postman', 'CompTIA A+']
  },
  {
    category: 'creative',
    badge: 'Creative & Video',
    title: 'Graphic Design, Animation & Video Editing',
    summary: 'Brand identity systems, promotional artwork, motion/animation graphics, commercial layouts, and video post-production.',
    items: ['Photoshop', 'Illustrator', 'CorelDRAW', 'Premiere Pro', 'After Effects', 'Animation Design', 'Video Editing']
  },
  {
    category: 'creative',
    badge: 'Media & Analytics',
    title: 'Music Distribution, Marketing & Data Tools',
    summary: 'DSP release campaigns, playlist pitching, social media strategy, statistical analysis, and business reporting.',
    items: ['Spotify', 'Audiomack', 'Boomplay', 'YouTube Music', 'ONErpm', 'STATA', 'E-Views', 'Excel', 'Peachtree']
  }
];

function Donemmynaija_VerifyLinkedFiles() {
  const statusEl = document.getElementById('Donemmynaija_LinkStatusText');
  if (!statusEl) return;

  let cssLoaded = false;
  try {
    cssLoaded = Array.from(document.styleSheets).some(
      (sheet) => sheet.href && sheet.href.includes('Donemmynaija.css')
    );
  } catch (err) {
    cssLoaded = false;
  }

  statusEl.textContent = cssLoaded
    ? 'Linked & Active: index.html + Donemmynaija.css + Donemmynaija.js'
    : 'index.html running with Donemmynaija.js (place Donemmynaija.css in same folder)';
}

function Donemmynaija_UpdateCopyrightYear() {
  const yearEl = document.getElementById('Donemmynaija_CopyrightYear');
  if (!yearEl) return;
  const currentYear = new Date().getFullYear();
  const endYear = Math.max(2026, currentYear);
  yearEl.textContent = `2015 \u2013 ${endYear}`;
}

function Donemmynaija_ShowToast(message) {
  const toast = document.getElementById('Donemmynaija_Toast');
  const msgEl = document.getElementById('Donemmynaija_ToastMessage');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('hidden');

  if (Donemmynaija_State.toastTimer) {
    clearTimeout(Donemmynaija_State.toastTimer);
  }
  Donemmynaija_State.toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

function Donemmynaija_ToggleMobileMenu() {
  const menu = document.getElementById('Donemmynaija_MobileMenu');
  if (!menu) return;
  menu.classList.toggle('hidden');
}

function Donemmynaija_TogglePrintPreview() {
  Donemmynaija_State.printPreview = !Donemmynaija_State.printPreview;
  document.body.classList.toggle('Donemmynaija_PrintPreview', Donemmynaija_State.printPreview);
  const label = document.getElementById('Donemmynaija_ThemeLabel');
  if (label) {
    label.textContent = Donemmynaija_State.printPreview ? 'Dark Mode' : 'Print Preview';
  }
  Donemmynaija_ShowToast(
    Donemmynaija_State.printPreview ? 'Light Print-Preview mode enabled' : 'Dark Executive mode enabled'
  );
}

function Donemmynaija_ExportPDF() {
  const wasPrintPreview = Donemmynaija_State.printPreview;
  if (!wasPrintPreview) {
    document.body.classList.add('Donemmynaija_PrintPreview');
  }
  Donemmynaija_ShowToast('Opening print dialog to save as PDF...');
  setTimeout(() => {
    window.print();
    if (!wasPrintPreview) {
      document.body.classList.remove('Donemmynaija_PrintPreview');
    }
  }, 180);
}

function Donemmynaija_HandlePortraitUpload(event) {
  try {
    const file = event && event.target && event.target.files && event.target.files[0];
    if (!file) return;
    const img = document.getElementById('Donemmynaija_PortraitImg');
    if (!img) return;
    const reader = new FileReader();
    reader.onload = function (loadEvent) {
      if (loadEvent && loadEvent.target && typeof loadEvent.target.result === 'string') {
        img.src = loadEvent.target.result;
        Donemmynaija_ShowToast('Portrait updated');
      }
    };
    reader.readAsDataURL(file);
  } catch (err) {
    Donemmynaija_ShowToast('Unable to load selected image');
  }
}

function Donemmynaija_RenderStack(filterKey = Donemmynaija_State.activeFilter) {
  const grid = document.getElementById('Donemmynaija_StackGrid');
  if (!grid) return;

  const filtered = filterKey === 'all'
    ? Donemmynaija_StackData
    : Donemmynaija_StackData.filter((card) => card.category === filterKey);

  grid.innerHTML = filtered.map((card) => `
    <article class="Donemmynaija_Card Donemmynaija_StackCard Donemmynaija_GlowHover">
      <div>
        <span class="Donemmynaija_Badge">${card.badge}</span>
        <h3>${card.title}</h3>
        <p>${card.summary}</p>
      </div>
      <div class="Donemmynaija_TagList">
        ${card.items.map((tech) => `<span>${tech}</span>`).join('')}
      </div>
    </article>
  `).join('');
}

function Donemmynaija_FilterStack(filterKey) {
  Donemmynaija_State.activeFilter = filterKey;
  const buttons = document.querySelectorAll('#Donemmynaija_FilterBar .Donemmynaija_FilterBtn');
  buttons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-filter') === filterKey);
  });
  Donemmynaija_RenderStack(filterKey);
}

function Donemmynaija_CopyEmail(email = Donemmynaija_State.primaryEmail) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(email).then(() => {
        Donemmynaija_ShowToast(`Copied ${email} to clipboard`);
      }).catch(() => {
        Donemmynaija_FallbackCopy(email);
      });
    } else {
      Donemmynaija_FallbackCopy(email);
    }
  } catch (err) {
    Donemmynaija_FallbackCopy(email);
  }
}

function Donemmynaija_FallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    Donemmynaija_ShowToast(`Copied ${text} to clipboard`);
  } catch (err) {
    Donemmynaija_ShowToast(text);
  }
  document.body.removeChild(textarea);
}

function Donemmynaija_OpenCertificate(certId) {
  const cert = Donemmynaija_Certificates[certId];
  const modal = document.getElementById('Donemmynaija_CertModal');
  if (!cert || !modal) return;

  Donemmynaija_State.activeCertId = certId;

  const issuerEl = document.getElementById('Donemmynaija_CertModalIssuer');
  const titleEl = document.getElementById('Donemmynaija_CertModalTitle');
  const courseEl = document.getElementById('Donemmynaija_CertModalCourse');
  const detailsEl = document.getElementById('Donemmynaija_CertModalDetails');
  const metaEl = document.getElementById('Donemmynaija_CertModalMeta');
  const galleryEl = document.getElementById('Donemmynaija_CertImageGallery');

  if (issuerEl) issuerEl.textContent = cert.issuer;
  if (titleEl) titleEl.textContent = cert.title;
  if (courseEl) courseEl.textContent = cert.course;
  if (detailsEl) detailsEl.textContent = cert.details;
  if (metaEl) {
    metaEl.innerHTML = cert.meta.map((line) => `<span>${line}</span>`).join('');
  }

  if (galleryEl) {
    const images = [];
    if (cert.image) {
      images.push({ src: cert.image, label: cert.title });
    }
    if (cert.testimonialImage) {
      images.push({ src: cert.testimonialImage, label: 'WASSCE Testimonial' });
    }

    if (images.length > 0) {
      galleryEl.innerHTML = images.map((item) => `
        <figure class="Donemmynaija_CertFigure">
          <img src="${item.src}" alt="${item.label}" class="Donemmynaija_CertImage" />
          <figcaption>${item.label}</figcaption>
        </figure>
      `).join('');
    } else {
      galleryEl.innerHTML = `
        <div class="Donemmynaija_CertNoImage">
          No scanned image file attached for this record yet. Use "Attach Certificate Image" below to load a local image.
        </div>
      `;
    }
  }

  modal.classList.remove('hidden');
}

function Donemmynaija_HandleCertImageUpload(event) {
  try {
    const file = event && event.target && event.target.files && event.target.files[0];
    const certId = Donemmynaija_State.activeCertId;
    if (!file || !certId || !Donemmynaija_Certificates[certId]) return;

    const reader = new FileReader();
    reader.onload = function (loadEvent) {
      if (loadEvent && loadEvent.target && typeof loadEvent.target.result === 'string') {
        Donemmynaija_Certificates[certId].image = loadEvent.target.result;
        Donemmynaija_OpenCertificate(certId);
        Donemmynaija_ShowToast('Certificate image loaded');
      }
    };
    reader.readAsDataURL(file);
  } catch (err) {
    Donemmynaija_ShowToast('Unable to load certificate image');
  }
}

function Donemmynaija_CloseCertificate() {
  const modal = document.getElementById('Donemmynaija_CertModal');
  if (!modal) return;
  modal.classList.add('hidden');
}

function Donemmynaija_BindEvents() {
  const themeBtn = document.getElementById('Donemmynaija_ThemeBtn');
  const pdfBtn = document.getElementById('Donemmynaija_PdfBtn');
  const menuBtn = document.getElementById('Donemmynaija_MenuBtn');
  const portraitInput = document.getElementById('Donemmynaija_PortraitInput');
  const certImageInput = document.getElementById('Donemmynaija_CertImageInput');
  const copyEmailBtn = document.getElementById('Donemmynaija_CopyEmailBtn');
  const certModal = document.getElementById('Donemmynaija_CertModal');
  const certCloseBtn = document.getElementById('Donemmynaija_CertCloseBtn');

  if (themeBtn) themeBtn.addEventListener('click', Donemmynaija_TogglePrintPreview);
  if (pdfBtn) pdfBtn.addEventListener('click', Donemmynaija_ExportPDF);
  if (menuBtn) menuBtn.addEventListener('click', Donemmynaija_ToggleMobileMenu);
  if (portraitInput) portraitInput.addEventListener('change', Donemmynaija_HandlePortraitUpload);
  if (certImageInput) certImageInput.addEventListener('change', Donemmynaija_HandleCertImageUpload);
  if (copyEmailBtn) copyEmailBtn.addEventListener('click', () => Donemmynaija_CopyEmail());
  if (certCloseBtn) certCloseBtn.addEventListener('click', Donemmynaija_CloseCertificate);

  if (certModal) {
    certModal.addEventListener('click', (event) => {
      if (event.target === certModal) {
        Donemmynaija_CloseCertificate();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      Donemmynaija_CloseCertificate();
    }
  });

  const certViewButtons = document.querySelectorAll('.Donemmynaija_CertViewBtn');
  certViewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const certId = btn.getAttribute('data-cert-id');
      if (certId) {
        Donemmynaija_OpenCertificate(certId);
      }
    });
  });

  const mobileLinks = document.querySelectorAll('#Donemmynaija_MobileMenu a');
  mobileLinks.forEach((link) => {
    link.addEventListener('click', Donemmynaija_ToggleMobileMenu);
  });

  const filterButtons = document.querySelectorAll('#Donemmynaija_FilterBar .Donemmynaija_FilterBtn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterKey = btn.getAttribute('data-filter') || 'all';
      Donemmynaija_FilterStack(filterKey);
    });
  });
}

function Donemmynaija_Init() {
  Donemmynaija_VerifyLinkedFiles();
  Donemmynaija_UpdateCopyrightYear();
  Donemmynaija_BindEvents();
  Donemmynaija_RenderStack('all');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', Donemmynaija_Init);
} else {
  Donemmynaija_Init();
}