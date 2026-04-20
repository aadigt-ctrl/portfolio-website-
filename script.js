/**
 * Portfolio - Main JavaScript File
 */

import {
    validateEmail,
    validatePhone,
    showToast,
    getThemePreference,
    saveThemePreference,
    smoothScroll,
    filterElements,
    addEventListeners,
    toggleClass,
    removeClass,
    addClass
} from './utils.js';

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initScrollToTop();
    initSmoothScroll();
    initProjectFiltering();
    initSkillsFiltering();
    initFormSubmission();
    initCVDownload();
    initIntersectionObserver();
    initHeaderScroll();
});

// ============================================
// THEME TOGGLE
// ============================================

const initThemeToggle = () => {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Apply saved theme
    const currentTheme = getThemePreference();
    if (currentTheme === 'light') {
        body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        const isLightTheme = toggleTheme(body);
        saveThemePreference(isLightTheme ? 'light' : 'dark');
        themeToggle.innerHTML = isLightTheme ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
};

const toggleTheme = (body) => {
    body.classList.toggle('light-theme');
    return body.classList.contains('light-theme');
};

// ============================================
// MOBILE MENU
// ============================================

const initMobileMenu = () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('nav-menu');

    if (!mobileMenuBtn || !navMenu) return;

    mobileMenuBtn.addEventListener('click', () => {
        toggleClass(navMenu, 'active');
        updateMobileMenuIcon(mobileMenuBtn, navMenu.classList.contains('active'));
    });

    // Close menu when link is clicked
    document.querySelectorAll('#nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            removeClass(navMenu, 'active');
            updateMobileMenuIcon(mobileMenuBtn, false);
        });
    });
};

const updateMobileMenuIcon = (btn, isActive) => {
    btn.innerHTML = isActive ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
};

// ============================================
// SCROLL TO TOP
// ============================================

const initScrollToTop = () => {
    const scrollToTopBtn = document.getElementById('scrollToTop');

    if (!scrollToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            addClass(scrollToTopBtn, 'show');
        } else {
            removeClass(scrollToTopBtn, 'show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                smoothScroll(href);
            }
        });
    });
};

// ============================================
// PROJECT FILTERING
// ============================================

const initProjectFiltering = () => {
    const filterButtons = document.querySelectorAll('#filterButtons .filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            updateActiveFilter(button, filterButtons);
            const filterValue = button.getAttribute('data-filter');
            filterElements(filterValue, 'data-category', projectCards);
        });
    });
};

// ============================================
// SKILLS FILTERING
// ============================================

const initSkillsFiltering = () => {
    const skillFilters = document.querySelectorAll('#skillFilters .filter-btn');
    const skillCards = document.querySelectorAll('#skillsGrid .skill-card');

    if (skillFilters.length === 0) return;

    skillFilters.forEach(button => {
        button.addEventListener('click', () => {
            updateActiveFilter(button, skillFilters);
            const filterValue = button.getAttribute('data-skill-filter');
            filterElements(filterValue, 'data-skill-category', skillCards);
        });
    });
};

const updateActiveFilter = (activeBtn, allButtons) => {
    allButtons.forEach(btn => removeClass(btn, 'active'));
    addClass(activeBtn, 'active');
};

// ============================================
// FORM SUBMISSION
// ============================================

const initFormSubmission = () => {
    const contactForm = document.querySelector('.contact-form');

    if (!contactForm) return;

    contactForm.addEventListener('submit', handleFormSubmit);
};

const handleFormSubmit = (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation
    if (!validateFormData(name, email, phone, message)) return;

    // Create and send email
    sendFormData(name, email, phone, message, event);
};

const validateFormData = (name, email, phone, message) => {
    if (!name) {
        showToast('Please enter your name', 'error');
        return false;
    }

    if (!email || !validateEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return false;
    }

    if (phone && !validatePhone(phone)) {
        showToast('Please enter a valid phone number', 'error');
        return false;
    }

    if (!message) {
        showToast('Please enter a message', 'error');
        return false;
    }

    return true;
};

const sendFormData = (name, email, phone, message, event) => {
    const mailtoLink = `mailto:adithyagt2580@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0A%0AMessage:%0A${encodeURIComponent(message)}`;

    showToast('Message sent! Opening your email client...', 'success');

    setTimeout(() => {
        window.location.href = mailtoLink;
    }, 1500);

    setTimeout(() => {
        event.target.reset();
    }, 2000);
};

// ============================================
// CV DOWNLOAD
// ============================================

const initCVDownload = () => {
    document.querySelectorAll('.cv-download').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('CV download feature ready! Add your CV file to enable downloads.', 'success');
            // To enable actual download:
            // window.location.href = 'path/to/your/cv.pdf';
        });
    });
};

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const initIntersectionObserver = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .skill-card, .testimonial-card, .blog-card').forEach(el => {
        observer.observe(el);
    });
};

// ============================================
// HEADER SHADOW ON SCROLL
// ============================================

const initHeaderScroll = () => {
    const header = document.getElementById('header');

    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
};
