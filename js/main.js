/**
 * THE VALORIAN - Main JavaScript
 * Handles navigation, animations, lazy loading, and performance optimization
 */

// ============================================
// NAVIGATION
// ============================================
class Navigation {
    constructor() {
        this.nav = document.getElementById('mainNav');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.lastScroll = 0;
        this.isMenuOpen = false;

        this.init();
    }

    init() {
        this.handleScroll();
        this.handleToggle();
        this.handleSmoothScroll();

        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add scrolled class for styling
        if (currentScroll > 100) {
            this.nav.classList.add('nav-scrolled');
        } else {
            this.nav.classList.remove('nav-scrolled');
        }

        // Hide/show nav on scroll (except when menu is open)
        if (!this.isMenuOpen && currentScroll > 300) {
            if (currentScroll > this.lastScroll) {
                // Scrolling down
                this.nav.classList.add('nav-hidden');
            } else {
                // Scrolling up
                this.nav.classList.remove('nav-hidden');
            }
        }

        this.lastScroll = currentScroll;
    }

    handleToggle() {
        if (!this.navToggle) return;

        this.navToggle.addEventListener('click', () => {
            this.isMenuOpen = !this.isMenuOpen;
            this.navToggle.classList.toggle('active');
            this.navMenu.classList.toggle('active');

            // Prevent body scroll when menu is open
            document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        const navLinks = this.navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.navToggle.click();
                }
            });
        });
    }

    handleSmoothScroll() {
        const scrollButtons = document.querySelectorAll('[data-scroll]');

        scrollButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = button.getAttribute('data-scroll');
                const target = document.querySelector(targetId);

                if (target) {
                    const offset = 80; // Nav height
                    const targetPosition = target.offsetTop - offset;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ============================================
// LAZY LOADING IMAGES
// ============================================
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        this.observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px'
            });

            this.images.forEach(img => this.observer.observe(img));
        } else {
            // Fallback for older browsers
            this.images.forEach(img => this.loadImage(img));
        }
    }

    loadImage(img) {
        if (img.dataset.src) {
            img.src = img.dataset.src;
        }
        img.classList.add('loaded');
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.card, .experience-card, .section-header');
        this.init();
    }

    init() {
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '0';
                        entry.target.style.transform = 'translateY(30px)';

                        setTimeout(() => {
                            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, 100);

                        this.observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            this.elements.forEach((el, index) => {
                // Stagger the animations
                el.style.transitionDelay = `${index * 0.1}s`;
                this.observer.observe(el);
            });
        }
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================
class Parallax {
    constructor() {
        this.hero = document.querySelector('.hero-video-element');
        this.init();
    }

    init() {
        if (!this.hero) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;

            if (scrolled < window.innerHeight) {
                this.hero.style.transform = `translate3d(0, ${rate}px, 0)`;
            }
        });
    }
}

// ============================================
// VIDEO HANDLING
// ============================================
class VideoHandler {
    constructor() {
        this.video = document.querySelector('.hero-video-element');
        this.init();
    }

    init() {
        if (!this.video) return;

        // Pause video when not in viewport (performance)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.video.play().catch(err => console.log('Video play failed:', err));
                } else {
                    this.video.pause();
                }
            });
        }, { threshold: 0.25 });

        observer.observe(this.video);

        // Reduce video quality on slower connections
        if ('connection' in navigator) {
            const connection = navigator.connection;
            if (connection.effectiveType === '3g' || connection.effectiveType === '2g') {
                this.video.style.display = 'none';
                // Show poster image instead
            }
        }
    }
}

// ============================================
// ANALYTICS TRACKING
// ============================================
class Analytics {
    constructor() {
        this.init();
    }

    init() {
        // Track "Book Now" button clicks
        const bookButtons = document.querySelectorAll('[data-track]');

        bookButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const trackingId = button.getAttribute('data-track');
                this.trackEvent('cta_click', trackingId);
            });
        });

        // Track scroll depth
        this.trackScrollDepth();
    }

    trackEvent(category, action) {
        // Google Analytics 4 event tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                'event_category': category,
                'event_label': window.location.pathname
            });
        }

        console.log('Event tracked:', category, action);
    }

    trackScrollDepth() {
        const depths = [25, 50, 75, 100];
        const tracked = new Set();

        window.addEventListener('scroll', () => {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

            depths.forEach(depth => {
                if (scrollPercent >= depth && !tracked.has(depth)) {
                    this.trackEvent('scroll_depth', `${depth}%`);
                    tracked.add(depth);
                }
            });
        });
    }
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
class Performance {
    constructor() {
        this.init();
    }

    init() {
        // Preload critical images
        this.preloadCritical();

        // Log performance metrics
        this.logPerformance();

        // Optimize images for retina displays
        this.handleRetina();
    }

    preloadCritical() {
        const criticalImages = [
            'assets/images/hero-poster.jpg'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }

    logPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = window.performance.timing;
                    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                    const connectTime = perfData.responseEnd - perfData.requestStart;
                    const renderTime = perfData.domComplete - perfData.domLoading;

                    console.log('📊 Performance Metrics:');
                    console.log(`Total Load Time: ${pageLoadTime}ms`);
                    console.log(`Connect Time: ${connectTime}ms`);
                    console.log(`Render Time: ${renderTime}ms`);
                }, 0);
            });
        }
    }

    handleRetina() {
        if (window.devicePixelRatio > 1) {
            const images = document.querySelectorAll('img[data-src-2x]');
            images.forEach(img => {
                const retinaSource = img.getAttribute('data-src-2x');
                if (retinaSource) {
                    img.src = retinaSource;
                }
            });
        }
    }
}

// ============================================
// FORM HANDLING
// ============================================
class FormHandler {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }

    init() {
        this.forms.forEach(form => {
            form.addEventListener('submit', (e) => this.handleSubmit(e, form));
        });
    }

    async handleSubmit(e, form) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitButton = form.querySelector('[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        try {
            // Simulate API call (replace with actual endpoint)
            await this.simulateAPICall(data);

            // Show success message
            this.showMessage('Thank you! We will contact you shortly.', 'success');
            form.reset();
        } catch (error) {
            // Show error message
            this.showMessage('Something went wrong. Please try again.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }

    simulateAPICall(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 1000);
        });
    }

    showMessage(message, type) {
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 8px;
            box-shadow: 0 4px 16px rgba(0,0,0,0.1);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(messageEl);

        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => messageEl.remove(), 300);
        }, 3000);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
const utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// ============================================
// INITIALIZE ALL MODULES
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏨 The Valorian - Initializing...');

    // Initialize all modules
    new Navigation();
    new LazyLoader();
    new ScrollAnimations();
    new Parallax();
    new VideoHandler();
    new Analytics();
    new Performance();
    new FormHandler();

    console.log('✨ The Valorian - Ready');
});

// ============================================
// SERVICE WORKER (for PWA capabilities)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ============================================
// EXTERNAL LINK HANDLING
// ============================================
document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="http"]');
    if (link && !link.hostname.includes(window.location.hostname)) {
        link.setAttribute('rel', 'noopener noreferrer');
        link.setAttribute('target', '_blank');
    }
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('active')) {
            navToggle.click();
        }
    }
});

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    // Could send to error tracking service
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    // Could send to error tracking service
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Navigation,
        LazyLoader,
        ScrollAnimations,
        Parallax,
        VideoHandler,
        Analytics,
        Performance,
        FormHandler,
        utils
    };
}
