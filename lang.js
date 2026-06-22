// ---------- TRANSLATIONS ----------
const translations = {
    fa: {
        "about-me": "درباره من",
        "pdf": "رزومه PDF",
        "fh1": "آرین آلیانی",
        "fh2": "دانش‌آموز رشته کامپیوتر",
        "skill": "مهارت‌ها",
        "portfolio": "نمونه‌کارها",
        "p1": "من آرین آلیانی هستم، ۱۷ ساله. به‌تازگی پایه یازدهم رشته کامپیوتر را در هنرستان فنی به پایان رسانده‌ام.",
        "p2": "علاقه‌ام به کامپیوتر از بچگی و از دل بازی‌های ویدیویی شروع شد؛ همیشه دوست داشتم بدانم پشت‌پرده‌ی هر چیزی چطور کار می‌کند. تا امروز چند پروژه ساخته‌ام: یک وب‌سایت با HTML و CSS، یک اپلیکیشن دسکتاپ با پایگاه‌داده، و یک اینفوگرافیک درباره‌ی هوش مصنوعی.",
        "p3": "هنوز تجربه کاری رسمی ندارم، اما سریع یاد می‌گیرم، خلاق هستم و از حل مسئله لذت می‌برم. دیباگ کردن برایم ترسناک نیست؛ برعکس، انگیزه‌ام را برای عمیق‌تر شدن در موضوع بیشتر می‌کند.",
        "p4": "هدف کوتاه‌مدت من این است که در یک تیم حرفه‌ای کارآموزی کنم و با روند واقعی پروژه‌ها آشنا شوم. در بلندمدت هم دوست دارم روزی کار خودم را شروع کنم، احتمالاً در حوزه‌ی هوش مصنوعی.",
        "skill-expertise": "مهارت‌ها و تخصص‌ها",
        "name-project1": "اینفوگرافیک آشنایی با هوش مصنوعی",
        "description1": "یک اینفوگرافیک بصری که مفاهیم پایه‌ی هوش مصنوعی را برای مخاطب عام ساده می‌کند؛ یک پروژه‌ی مدرسه‌ای.",
        "name-project2": "سیستم مدیریت کتابخانه",
        "description2": "پروژه کتابخانه با C# Windows Forms و Access ساخته شده است. کاربران بدون ورود مدیر امکان افزودن یا ویرایش اطلاعات را ندارند. قابلیت جستجوی کتاب، تغییر فونت و رنگ‌بندی نیز فراهم شده است.",
        "name-project3": "سیستم ورود و مدیریت کاربران",
        "description3": "یک اپلیکیشن دسکتاپ با سی‌شارپ (Windows Forms) و SQLite شامل ثبت‌نام، احراز هویت و مدیریت داده‌ی کاربران.",
        "name-project4": "سیستم ورود وب",
        "description4": "نسخه‌ی وب همان سیستم ورود بالا، این‌بار با PHP و MySQL.",
        "status-inprogress": "در حال ساخت",
        "viewProject": "مشاهده پروژه",
        "contact": "تماس با من",
        "email": "ایمیل",
        "phone": "تلفن",
        "call-now": "تماس",
        "github": "گیت‌هاب",
        "telegram": "تلگرام",
        "sendmessage": "ارسال پیام",
        "view-profile": "مشاهده پروفایل",
        "instagram-link": "دنبال کردن در اینستاگرام",
        "footer-copy": "© ۲۰۲۶ آرین آلیانی. تمامی حقوق محفوظ است."
    },
    en: {
        "about-me": "About Me",
        "pdf": "PDF Resume",
        "fh1": "Arian Aliani",
        "fh2": "Computer Student",
        "skill": "Skills",
        "portfolio": "Portfolio",
        "p1": "I'm Arian Aliani, 17 years old. I've just finished 11th grade in Computer Science at a technical high school.",
        "p2": "My curiosity about computers started in childhood through video games — I've always wanted to understand how things work behind the scenes. So far I've built a few projects: a website with HTML and CSS, a desktop application with a database, and an infographic about artificial intelligence.",
        "p3": "I don't have formal work experience yet, but I learn quickly, I'm creative, and I enjoy solving problems. Debugging doesn't scare me — it actually motivates me to dig deeper.",
        "p4": "My short-term goal is to intern with a professional team and learn how real projects are built. Long-term, I'd like to start something of my own — possibly in the field of artificial intelligence.",
        "skill-expertise": "Skills & Expertise",
        "name-project1": "AI Explained — Infographic",
        "description1": "A visual infographic breaking down core artificial intelligence concepts for a general audience, created as a school project.",
        "name-project2": "Library Management System",
        "description2": "A library management project built with C# Windows Forms and Access Database. Only administrators can modify data. Features include book search, font customization, and color theme settings.",
        "name-project3": "User Login & Management System",
        "description3": "A desktop application built with C# (Windows Forms) and SQLite, featuring user registration, authentication, and data management.",
        "name-project4": "Web Login System",
        "description4": "The web version of the project above, built with PHP and MySQL.",
        "status-inprogress": "In Progress",
        "viewProject": "View Project",
        "contact": "Contact Me",
        "email": "Email",
        "phone": "Phone",
        "call-now": "Call Now",
        "github": "GitHub",
        "telegram": "Telegram",
        "sendmessage": "Send Message",
        "view-profile": "View Profile",
        "instagram-link": "Follow on Instagram",
        "footer-copy": "© 2026 Arian Aliani. All rights reserved."
    }
};

// ---------- SET LANGUAGE FUNCTION ----------
function setLanguage(lang) {
    localStorage.setItem("language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    
    document.querySelectorAll("[data-lang]").forEach(el => {
        const key = el.dataset.lang;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    
    if (typeof renderSkills === "function") {
        renderSkills(lang);
    }
}

// ---------- EVENT LISTENERS ----------
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.btn-lang').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            if (lang) {
                setLanguage(lang);
            }
        });
    });
    
    const savedLang = localStorage.getItem("language") || "en";
    setLanguage(savedLang);
});

window.setLanguage = setLanguage;