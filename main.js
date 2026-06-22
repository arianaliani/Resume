// ---------- DARKMODE ----------
let darkmode = localStorage.getItem('darkmode');
const themeSwitch = document.getElementById('theme-switch');

function enableDarkmode() {
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode', 'active');
}

function disableDarkmode() {
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode', 'null');
}

if (darkmode === 'active') enableDarkmode();

themeSwitch.addEventListener('click', () => {
    darkmode = localStorage.getItem('darkmode');
    darkmode !== 'active' ? enableDarkmode() : disableDarkmode();
});

// ---------- SKILLS ----------
const skillsData = [
    { 
        en: { name: "Frontend", level: "Comfortable" },
        fa: { name: "فرانت‌اند", level: "آشنا" },
        progress: 70, 
        techs: ["HTML", "CSS", "JavaScript"] 
    },
    { 
        en: { name: "Programming & Logic", level: "Core Skill" },
        fa: { name: "برنامه‌نویسی و منطق", level: "مهارت اصلی" },
        progress: 78, 
        techs: ["C#", "Python", "OOP"] 
    },
    { 
        en: { name: "Web Backend", level: "Learning" },
        fa: { name: "بک‌اند وب", level: "در حال یادگیری" },
        progress: 55, 
        techs: ["PHP", "MySQL", "SQLite"] 
    },
    { 
        en: { name: "IT & Networking", level: "Familiar" },
        fa: { name: "آی‌تی و شبکه", level: "آشنا" },
        progress: 60, 
        techs: ["Network+", "Hardware", "Windows"] 
    },
    // ====== مهارت جدید ======
    { 
        en: { name: "Other", level: "Proficient" },
        fa: { name: "سایر مهارت‌ها", level: "مسلط" },
        progress: 80, 
        techs: ["Microsoft Office", "Adobe Illustrator", "Adobe Photoshop"] 
    }
];

function renderSkills(lang) {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;
    
    const safeLang = lang === 'fa' ? 'fa' : 'en';
    grid.innerHTML = '';
    
    skillsData.forEach(skill => {
        const data = skill[safeLang];
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.innerHTML = `
            <div class="skill-header">
                <span class="skill-years">${data.level}</span>
                <h3 class="skill-name">${data.name}</h3>
            </div>
            <div class="skill-progress">
                <div class="skill-progress-fill" data-width="${skill.progress}%"></div>
            </div>
            <div class="skill-techs">
                ${skill.techs.map(t => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
        `;
        grid.appendChild(card);
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.querySelector('.skill-progress-fill');
                if (fill) fill.style.width = fill.dataset.width;
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.skill-card').forEach(c => observer.observe(c));
}

// ---------- TYPING ANIMATION ----------
const titlesData = {
    en: ["Computer Student", "Frontend Developer", "Backend Developer", "Problem Solver"],
    fa: ["دانش‌آموز رشته کامپیوتر", "توسعه‌دهنده فرانت‌اند", "توسعه‌دهنده بک‌اند", "حل‌کننده مسئله"]
};

const subtitleEl = document.querySelector('.first-section h2');
let currentTitle = 0;
let isDeleting = false;
let charIndex = 0;
let currentText = '';

function typeEffect() {
    const lang = localStorage.getItem('language') || 'en';
    const titles = titlesData[lang] || titlesData.en;
    const fullText = titles[currentTitle];
    
    if (isDeleting) {
        currentText = fullText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        currentText = fullText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    subtitleEl.textContent = currentText;
    
    let speed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === fullText.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentTitle = (currentTitle + 1) % titles.length;
        speed = 500;
    }
    
    setTimeout(typeEffect, speed);
}

setTimeout(typeEffect, 1000);

// ===================================
// PROJECT DATA
// ===================================
// ===================================
// PROJECT DATA (ویرایش شده با تصاویر جدید)
// ===================================
const projectsData = {
    1: {
        title: { en: "AI Explained — Infographic", fa: "اینفوگرافیک آشنایی با هوش مصنوعی" },
        description: { en: "A visual infographic breaking down core artificial intelligence concepts for a general audience, created as a school project.", fa: "یک اینفوگرافیک بصری که مفاهیم پایه‌ی هوش مصنوعی را برای مخاطب عام ساده می‌کند؛ یک پروژه‌ی مدرسه‌ای." },
        type: "pdf",
        file: "img/infographic.pdf"
    },
    2: {
        title: { en: "Library Management System", fa: "سیستم مدیریت کتابخانه" },
        description: { en: "A library management project built with C# Windows Forms and Access Database. Only administrators can modify data. Features include book search, font customization, and color theme settings.", fa: "پروژه کتابخانه با C# Windows Forms و Access ساخته شده است. کاربران بدون ورود مدیر امکان افزودن یا ویرایش اطلاعات را ندارند. قابلیت جستجوی کتاب، تغییر فونت و رنگ‌بندی نیز فراهم شده است." },
        type: "gallery",  // ← تغییر به گالری
        files: [
            "img/1lib.png",
            "img/2lib.png",
            "img/3lib.png",
            "img/4lib.png",
            "img/5lib.png",
            "img/6lib.png"
        ]
    },
    3: {
        title: { en: "User Login & Management System", fa: "سیستم ورود و مدیریت کاربران" },
        description: { en: "A desktop application built with C# (Windows Forms) and SQLite, featuring user registration, authentication, and data management.", fa: "یک اپلیکیشن دسکتاپ با سی‌شارپ (Windows Forms) و SQLite شامل ثبت‌نام، احراز هویت و مدیریت داده‌ی کاربران." },
        type: "gallery",
        files: [
            "img/1user.png",
            "img/2user.png",
            "img/3user.png"
        ]
    },
    4: {
        title: { en: "Web Login System", fa: "سیستم ورود وب" },
        description: { en: "The web version of the project above, built with PHP and MySQL.", fa: "نسخه‌ی وب همان سیستم ورود بالا، این‌بار با PHP و MySQL." },
        type: "coming-soon"
    }
};

// ===================================
// MODAL SYSTEM
// ===================================

const projectModal = document.getElementById('projectModal');
const modalClose = document.querySelector('.modal-close');
const modalTitle = document.getElementById('modalTitle');
const modalImageContainer = document.getElementById('modalImageContainer');
const modalDescription = document.getElementById('modalDescription');

// ===================================
// COMING SOON MODAL
// ===================================

const comingSoonModal = document.getElementById('comingSoonModal');
const comingSoonClose = document.getElementById('comingSoonClose');

function openComingSoonModal() {
    comingSoonModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeComingSoonModal() {
    comingSoonModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

if (comingSoonClose) {
    comingSoonClose.addEventListener('click', closeComingSoonModal);
}

comingSoonModal.addEventListener('click', function(event) {
    if (event.target === comingSoonModal) {
        closeComingSoonModal();
    }
});

// ===================================
// OPEN PROJECT MODAL
// ===================================

function openProjectModal(projectId) {
    const lang = localStorage.getItem('language') || 'en';
    const project = projectsData[projectId];
    
    if (!project) return;
    
    // ====== اگر پروژه در حال ساخت است ======
    if (project.type === 'coming-soon') {
        openComingSoonModal();
        return;
    }
    
    modalTitle.textContent = project.title[lang] || project.title.en;
    modalDescription.textContent = project.description[lang] || project.description.en;
    
    modalImageContainer.innerHTML = '';
    
    // ====== گالری تصاویر ======
    if (project.type === 'gallery') {
        const galleryWrapper = document.createElement('div');
        galleryWrapper.style.display = 'flex';
        galleryWrapper.style.flexDirection = 'column';
        galleryWrapper.style.gap = '15px';
        
        project.files.forEach(file => {
            const img = document.createElement('img');
            img.src = file;
            img.alt = project.title.en;
            img.style.width = '100%';
            img.style.height = 'auto';
            img.style.maxHeight = '300px';
            img.style.objectFit = 'contain';
            img.style.borderRadius = '12px';
            img.style.background = '#f5f5f5';
            
            img.onerror = function() {
                this.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22400%22%20viewBox%3D%220%200%20800%20400%22%3E%3Crect%20fill%3D%22%232563eb%22%20width%3D%22800%22%20height%3D%22400%22%2F%3E%3Ctext%20fill%3D%22%23ffffff%22%20font-family%3D%22Arial%22%20font-size%3D%2230%22%20x%3D%22400%22%20y%3D%22200%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22central%22%3EProject%20Image%3C%2Ftext%3E%3C%2Fsvg%3E';
            };
            galleryWrapper.appendChild(img);
        });
        
        modalImageContainer.appendChild(galleryWrapper);
    }
    // ====== PDF ======
    else if (project.type === 'pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = project.file + '#toolbar=0';
        iframe.style.width = '100%';
        iframe.style.height = '500px';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '12px';
        iframe.style.background = '#f5f5f5';
        modalImageContainer.appendChild(iframe);
    }
    // ====== تک تصویر ======
    else {
        const img = document.createElement('img');
        img.src = project.file;
        img.alt = project.title.en;
        img.style.width = '100%';
        img.style.height = 'auto';
        img.style.maxHeight = '500px';
        img.style.objectFit = 'contain';
        img.style.borderRadius = '12px';
        
        img.onerror = function() {
            this.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22400%22%20viewBox%3D%220%200%20800%20400%22%3E%3Crect%20fill%3D%22%232563eb%22%20width%3D%22800%22%20height%3D%22400%22%2F%3E%3Ctext%20fill%3D%22%23ffffff%22%20font-family%3D%22Arial%22%20font-size%3D%2230%22%20x%3D%22400%22%20y%3D%22200%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22central%22%3EProject%20Image%3C%2Ftext%3E%3C%2Fsvg%3E';
        };
        modalImageContainer.appendChild(img);
    }
    
    projectModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// ===================================
// CLOSE PROJECT MODAL
// ===================================

function closeProjectModal() {
    projectModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    modalImageContainer.innerHTML = '';
}

if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
}

projectModal.addEventListener('click', function(event) {
    if (event.target === projectModal) {
        closeProjectModal();
    }
});

// ===================================
// VIEW PROJECT BUTTONS
// ===================================

document.querySelectorAll('.btn-view-project').forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault();
        const projectId = parseInt(this.dataset.project);
        openProjectModal(projectId);
    });
});

// ===================================
// PDF MODAL (Resume)
// ===================================

const pdfModal = document.getElementById('pdfModal');
const showPdfBtn = document.getElementById('showPdfBtn');
const pdfCloseBtn = document.getElementById('pdfCloseBtn');

if (showPdfBtn) {
    showPdfBtn.addEventListener('click', function() {
        pdfModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
}

if (pdfCloseBtn) {
    pdfCloseBtn.addEventListener('click', function() {
        pdfModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

pdfModal.addEventListener('click', function(event) {
    if (event.target === pdfModal) {
        pdfModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ===================================
// RESUME PDF MODAL (دکمه جدید)
// ===================================

const resumeModal = document.getElementById('resumeModal');
const showResumeBtn = document.getElementById('showResumeBtn');
const resumeCloseBtn = document.getElementById('resumeCloseBtn');

if (showResumeBtn) {
    showResumeBtn.addEventListener('click', function() {
        resumeModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
}

if (resumeCloseBtn) {
    resumeCloseBtn.addEventListener('click', function() {
        resumeModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

resumeModal.addEventListener('click', function(event) {
    if (event.target === resumeModal) {
        resumeModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ===================================
// ESCAPE KEY TO CLOSE ALL MODALS
// ===================================

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (projectModal.style.display === 'flex') {
            closeProjectModal();
        }
        if (pdfModal.style.display === 'flex') {
            pdfModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (resumeModal.style.display === 'flex') {
            resumeModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (comingSoonModal.style.display === 'flex') {
            closeComingSoonModal();
        }
    }
});

// ---------- INIT ----------
const savedLang = localStorage.getItem('language') || 'en';
renderSkills(savedLang);
