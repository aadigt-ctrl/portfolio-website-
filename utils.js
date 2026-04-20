/**
 * Utility Functions for Portfolio
 */

// ============================================
// VALIDATION UTILITIES
// ============================================

/**
 * Validate email address
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone or empty
 */
export const validatePhone = (phone) => {
    const phoneRegex = /^[\d+\-\s()]{7,}$/;
    return phoneRegex.test(phone) || phone === '';
};

// ============================================
// NOTIFICATION UTILITIES
// ============================================

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type: 'success' or 'error'
 */
export const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// ============================================
// STORAGE UTILITIES
// ============================================

/**
 * Get theme preference from localStorage
 * @returns {string} - Current theme: 'light' or 'dark'
 */
export const getThemePreference = () => {
    return localStorage.getItem('theme') || 'dark';
};

/**
 * Save theme preference to localStorage
 * @param {string} theme - Theme to save: 'light' or 'dark'
 */
export const saveThemePreference = (theme) => {
    localStorage.setItem('theme', theme);
};

// ============================================
// SCROLL UTILITIES
// ============================================

/**
 * Check if element is in viewport
 * @param {HTMLElement} el - Element to check
 * @returns {boolean} - True if in viewport
 */
export const isInViewport = (el) => {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
};

/**
 * Smooth scroll to element
 * @param {string} selector - CSS selector of element to scroll to
 */
export const smoothScroll = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

// ============================================
// ANIMATION UTILITIES
// ============================================

/**
 * Add fade-in animation to element
 * @param {HTMLElement} el - Element to animate
 * @param {number} delay - Delay in milliseconds
 */
export const fadeInUp = (el, delay = 0) => {
    setTimeout(() => {
        el.style.animation = 'fadeInUp 0.6s ease-out';
    }, delay);
};

// ============================================
// FILTER UTILITIES
// ============================================

/**
 * Filter elements by data attribute
 * @param {string} filterValue - Filter value
 * @param {string} dataAttribute - Data attribute name
 * @param {NodeList} elements - Elements to filter
 */
export const filterElements = (filterValue, dataAttribute, elements) => {
    elements.forEach(element => {
        const category = element.getAttribute(dataAttribute);
        if (filterValue === 'all' || category === filterValue) {
            element.style.display = 'block';
            fadeInUp(element, 10);
        } else {
            element.style.display = 'none';
        }
    });
};

// ============================================
// DOM UTILITIES
// ============================================

/**
 * Add event listeners to multiple elements
 * @param {NodeList} elements - Elements to attach listeners to
 * @param {string} event - Event type
 * @param {Function} callback - Callback function
 */
export const addEventListeners = (elements, event, callback) => {
    elements.forEach(element => {
        element.addEventListener(event, callback);
    });
};

/**
 * Toggle class on element
 * @param {HTMLElement} el - Element to toggle class on
 * @param {string} className - Class name to toggle
 */
export const toggleClass = (el, className) => {
    el.classList.toggle(className);
};

/**
 * Remove class from element
 * @param {HTMLElement} el - Element to remove class from
 * @param {string} className - Class name to remove
 */
export const removeClass = (el, className) => {
    el.classList.remove(className);
};

/**
 * Add class to element
 * @param {HTMLElement} el - Element to add class to
 * @param {string} className - Class name to add
 */
export const addClass = (el, className) => {
    el.classList.add(className);
};
