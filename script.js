// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const darkThemeTextRu = document.querySelector('#theme-toggle .lang-ru');
const darkThemeTextEn = document.querySelector('#theme-toggle .lang-en');

// Check for saved theme preference or use preferred color scheme
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Apply theme on load
function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark-theme');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        darkThemeTextRu.textContent = 'Тёмная тема';
        darkThemeTextEn.textContent = 'Dark theme';
    } else {
        document.body.classList.remove('dark-theme');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        darkThemeTextRu.textContent = 'Светлая тема';
        darkThemeTextEn.textContent = 'Light theme';
    }
}

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    applyTheme(true);
} else {
    applyTheme(false);
}

themeToggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-theme');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Language toggle
const languageToggle = document.getElementById('language-toggle');
const langIcon = languageToggle.querySelector('i');

// Check for saved language preference
const savedLang = localStorage.getItem('language');
if (savedLang === 'en') {
    document.body.classList.add('english');
}

// Function to update resume link
function updateResumeLink() {
    const isEnglish = document.body.classList.contains('english');
    const resumeLink = document.getElementById('resume-download');
    if (isEnglish) {
        resumeLink.href = 'resume_en.pdf';
        resumeLink.download = 'resume_en.pdf';
    } else {
        resumeLink.href = 'resume_ru.pdf';
        resumeLink.download = 'resume_ru.pdf';
    }
}

// Initialize resume link on page load
updateResumeLink();

languageToggle.addEventListener('click', () => {
    document.body.classList.toggle('english');
    const isEnglish = document.body.classList.contains('english');
    localStorage.setItem('language', isEnglish ? 'en' : 'ru');
    
    // Update resume link
    updateResumeLink();
    
    // Update theme button text based on current theme and language
    const isDark = document.body.classList.contains('dark-theme');
    if (isDark) {
        darkThemeTextRu.textContent = 'Тёмная тема';
        darkThemeTextEn.textContent = 'Dark theme';
    } else {
        darkThemeTextRu.textContent = 'Светлая тема';
        darkThemeTextEn.textContent = 'Light theme';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate skill bars on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            });
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Add animation to experience items
const experienceItems = document.querySelectorAll('.experience-item');
experienceItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
});