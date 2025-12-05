// ===================================
// SMOOTH SCROLLING & NAVIGATION
// ===================================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Simple validation
    if (!name || !email || !message) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;

    try {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // In a real scenario, you would send this to a server
        await simulateSubmission();

        showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
    } catch (error) {
        showMessage('Failed to send message. Please try again.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.style.color = type === 'success' ? '#22c55e' : '#ef4444';
    formMessage.style.padding = '1rem';
    formMessage.style.borderRadius = '8px';
    formMessage.style.background = type === 'success' ? '#f0fdf4' : '#fef2f2';

    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.style.color = '';
        formMessage.style.padding = '';
        formMessage.style.borderRadius = '';
        formMessage.style.background = '';
    }, 5000);
}

function simulateSubmission() {
    return new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards and skill categories on load
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.project-card, .skill-category, .stat');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        // Scrolling up
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }

    lastScroll = currentScroll;
});

// ===================================
// LAZY LOAD IMAGES (for future use)
// ===================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// KEYBOARD NAVIGATION ENHANCEMENT
// ===================================

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }

    // Smooth scroll with Tab key navigation
    if (e.key === 'Tab') {
        const focusedElement = document.activeElement;
        if (focusedElement && focusedElement.tagName === 'A') {
            focusedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
});

// ===================================
// PERFORMANCE: DEBOUNCE RESIZE
// ===================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const handleResize = debounce(() => {
    // Handle any resize-dependent logic here
}, 250);

window.addEventListener('resize', handleResize);

// ===================================
// SMOOTH SCROLL POLYFILL SUPPORT
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ACCESSIBILITY: ANNOUNCE NAVIGATION
// ===================================

const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('focus', () => {
        item.style.outline = '2px solid var(--primary)';
        item.style.outlineOffset = '4px';
    });

    item.addEventListener('blur', () => {
        item.style.outline = '';
        item.style.outlineOffset = '';
    });
});

// ===================================
// PERFORMANCE: REQUEST ANIMATION FRAME
// ===================================

let ticking = false;

function updateScroll() {
    // Placeholder for any scroll-dependent animations
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
    }
}, { passive: true });

// ===================================
// PRELOAD CRITICAL RESOURCES
// ===================================

// Preload fonts and styles for faster rendering
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Non-critical operations
    });
} else {
    setTimeout(() => {
        // Fallback for browsers without requestIdleCallback
    }, 2000);
}

console.log('✓ Portfolio script loaded successfully');
