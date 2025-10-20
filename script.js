/**
 * Motion Master - Interactive JavaScript
 * Educational Animation Website
 * Version: 1.0.0
 */

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function () {
    initializeWebsite();
});

function initializeWebsite() {
    setupNavigation();
    setupScrollAnimations();
    setupVideoControls();
    setupInteractiveElements();
    setupSmoothScrolling();
    setupBanners();
    setupAccessibility();
}

// ============================================================================
// NAVIGATION FUNCTIONALITY
// ============================================================================

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Navbar background on scroll
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.concept-card, .comparison-item, .principle-card, .team-member');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Observe content sections
    const contentSections = document.querySelectorAll('.content-text, .content-media');
    contentSections.forEach(el => {
        el.classList.add('slide-in-left');
        observer.observe(el);
    });

    // Observe video sections
    const videoSections = document.querySelectorAll('.video-section');
    videoSections.forEach(el => {
        el.classList.add('slide-in-right');
        observer.observe(el);
    });
}

// ============================================================================
// VIDEO CONTROLS
// ============================================================================

function setupVideoControls() {
    const videos = document.querySelectorAll('.educational-video');
    const playButtons = document.querySelectorAll('.play-btn');

    // Add event listeners to play buttons
    playButtons.forEach(button => {
        button.addEventListener('click', function () {
            const videoContainer = this.closest('.video-container');
            const video = videoContainer.querySelector('.educational-video');
            const overlay = videoContainer.querySelector('.video-overlay');

            if (video) {
                if (video.paused) {
                    video.play().then(() => {
                        overlay.style.opacity = '0';
                        console.log('Video started playing via button');
                    }).catch(error => {
                        console.error('Error playing video via button:', error);
                        video.load();
                        video.play().then(() => {
                            overlay.style.opacity = '0';
                        }).catch(loadError => {
                            console.error('Error loading video via button:', loadError);
                        });
                    });
                } else {
                    video.pause();
                    overlay.style.opacity = '1';
                }
            }
        });
    });

    // Add event listeners to videos for direct click
    videos.forEach(video => {
        video.addEventListener('click', function () {
            const overlay = this.parentElement.querySelector('.video-overlay');
            if (this.paused) {
                this.play().then(() => {
                    overlay.style.opacity = '0';
                    console.log('Video started playing via direct click');
                }).catch(error => {
                    console.error('Error playing video via direct click:', error);
                });
            } else {
                this.pause();
                overlay.style.opacity = '1';
            }
        });

        video.addEventListener('play', function () {
            const overlay = this.parentElement.querySelector('.video-overlay');
            overlay.style.opacity = '0';
        });

        video.addEventListener('pause', function () {
            const overlay = this.parentElement.querySelector('.video-overlay');
            overlay.style.opacity = '1';
        });

        // Show overlay on mouse leave when paused
        video.addEventListener('mouseleave', function () {
            if (this.paused) {
                const overlay = this.parentElement.querySelector('.video-overlay');
                overlay.style.opacity = '1';
            }
        });

        // Add error handling
        video.addEventListener('error', function () {
            console.error('Video error:', this.error);
        });

        // Add load event
        video.addEventListener('loadeddata', function () {
            console.log('Video loaded successfully');
        });
    });
}

// Video play function (called from HTML)
function playVideo(button) {
    const videoContainer = button.closest('.video-container');
    const video = videoContainer.querySelector('.educational-video');
    const overlay = videoContainer.querySelector('.video-overlay');

    if (video) {
        if (video.paused) {
            video.play().then(() => {
                overlay.style.opacity = '0';
                console.log('Video started playing');
            }).catch(error => {
                console.error('Error playing video:', error);
                // Fallback: try to load the video first
                video.load();
                video.play().then(() => {
                    overlay.style.opacity = '0';
                }).catch(loadError => {
                    console.error('Error loading video:', loadError);
                });
            });
        } else {
            video.pause();
            overlay.style.opacity = '1';
        }
    } else {
        console.error('Video element not found');
    }
}

// ============================================================================
// INTERACTIVE ELEMENTS
// ============================================================================

function setupInteractiveElements() {
    // Animated logo interaction
    const logo = document.querySelector('.logo-svg');
    if (logo) {
        logo.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });

        logo.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Concept cards hover effects
    const conceptCards = document.querySelectorAll('.concept-card');
    conceptCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Principle demos interaction
    const principleCards = document.querySelectorAll('.principle-card');
    principleCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const demo = this.querySelector('.principle-demo');
            if (demo) {
                demo.style.transform = 'scale(1.05)';
            }
        });

        card.addEventListener('mouseleave', function () {
            const demo = this.querySelector('.principle-demo');
            if (demo) {
                demo.style.transform = 'scale(1)';
            }
        });
    });

    // Team member cards interaction
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function () {
            const avatar = this.querySelector('.member-avatar');
            if (avatar) {
                avatar.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });

        member.addEventListener('mouseleave', function () {
            const avatar = this.querySelector('.member-avatar');
            if (avatar) {
                avatar.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// ============================================================================
// SMOOTH SCROLLING
// ============================================================================

function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================================================
// BANNER FUNCTIONALITY
// ============================================================================

function setupBanners() {
    // Auto-hide top banner after 5 seconds
    const topBanner = document.querySelector('.top-banner');
    if (topBanner) {
        setTimeout(() => {
            if (topBanner.style.display !== 'none') {
                topBanner.style.opacity = '0';
                setTimeout(() => {
                    topBanner.style.display = 'none';
                }, 300);
            }
        }, 5000);
    }
}

// Close top banner function
function closeTopBanner() {
    const topBanner = document.querySelector('.top-banner');
    if (topBanner) {
        topBanner.style.opacity = '0';
        setTimeout(() => {
            topBanner.style.display = 'none';
        }, 300);
    }
}

// Banner scroll animations
function setupBannerAnimations() {
    const banners = document.querySelectorAll('.banner-section');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('banner-visible');
            }
        });
    }, observerOptions);

    banners.forEach(banner => {
        observer.observe(banner);
    });
}

// Initialize banner animations
document.addEventListener('DOMContentLoaded', setupBannerAnimations);

// ============================================================================
// ACCESSIBILITY
// ============================================================================

function setupAccessibility() {
    // Add keyboard navigation for video controls
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, video');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function () {
            this.style.outline = '2px solid #F97316';
            this.style.outlineOffset = '2px';
        });

        element.addEventListener('blur', function () {
            this.style.outline = 'none';
        });
    });
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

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

// Performance optimization
const debouncedScrollHandler = debounce(function () {
    // Handle scroll events here if needed
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Error handling for videos
document.addEventListener('DOMContentLoaded', function () {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('error', function () {
            console.log('Video failed to load:', this.src);
            // You could show a placeholder or fallback content here
        });
    });
});

// ============================================================================
// END OF FILE
// ============================================================================