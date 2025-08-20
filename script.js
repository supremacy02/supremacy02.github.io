// DOM Elements
const loadingScreen = document.getElementById('loadingScreen');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');

// Loading Screen Animation
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 3000);
});


// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Navigation links without smooth scrolling
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'auto',
                block: 'start'
            });
        }
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Mobile navigation toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.classList.toggle('nav-open');
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('nav-open');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('nav-open');
    }
});

// Prevent scrolling when mobile menu is open
const style = document.createElement('style');
style.textContent = `
    body.nav-open {
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Reveal observed elements when they enter the viewport
            // Use the same class that our CSS listens to for opacity/transform reset
            entry.target.classList.add('scrolled-in-view');
            
            // Animate stat numbers
            if (entry.target.classList.contains('stat-number')) {
                animateStatNumber(entry.target);
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .portfolio-item, .stat-item, .contact-item, .section-header').forEach(el => {
    observer.observe(el);
});

// Animate stat numbers
function animateStatNumber(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Portfolio filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// 3D Tilt Effect for Service Cards (Desktop only)
if (window.innerWidth > 768) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Touch interactions for mobile
if ('ontouchstart' in window) {
    document.querySelectorAll('.service-card, .portfolio-item, .contact-item').forEach(card => {
        card.addEventListener('touchstart', () => {
            card.classList.add('touch-active');
        });
        
        card.addEventListener('touchend', () => {
            setTimeout(() => {
                card.classList.remove('touch-active');
            }, 150);
        });
    });
    
    // Add touch styles
    const touchStyles = document.createElement('style');
    touchStyles.textContent = `
        .touch-active {
            transform: scale(0.98) !important;
            transition: transform 0.1s ease !important;
        }
    `;
    document.head.appendChild(touchStyles);
}

// Parallax effect for background layers (Desktop only)
if (window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.marble-layer-1, .marble-layer-2, .marble-layer-3');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.2);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Optimize scroll performance for mobile
let ticking = false;
function updateScrollEffects() {
    if (window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.marble-layer-1, .marble-layer-2, .marble-layer-3');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.2);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
    ticking = false;
}

function requestScrollUpdate() {
    if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
    }
}

window.addEventListener('scroll', requestScrollUpdate);

// Form handling with animations
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitButton = contactForm.querySelector('button[type="submit"]');
    
    // Animate submit button
    submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    submitButton.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitButton.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
        submitButton.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
        
        setTimeout(() => {
            contactForm.reset();
            submitButton.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
            submitButton.style.background = '';
            submitButton.disabled = false;
        }, 3000);
    }, 2000);
});

// Form input animations
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });
    
    input.addEventListener('input', () => {
        if (input.value) {
            input.parentElement.classList.add('filled');
        } else {
            input.parentElement.classList.remove('filled');
        }
    });
});

// Floating animation for hero cards
document.querySelectorAll('.floating-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.5}s`;
    
    card.addEventListener('mouseenter', () => {
        card.style.animationPlayState = 'paused';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.animationPlayState = 'running';
    });
});

// Magnetic effect for buttons (Desktop only)
if (window.innerWidth > 768) {
    document.querySelectorAll('.marble-btn, .glass-btn').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) translateY(-3px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = '';
        });
    });
}

// Scroll-triggered animations
const scrollElements = document.querySelectorAll('.service-card, .portfolio-item, .about-content, .contact-content');

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add('scrolled-in-view');
};

const hideScrollElement = (element) => {
    element.classList.remove('scrolled-in-view');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener('scroll', handleScrollAnimation);


// Smooth reveal animations for sections
const revealElements = document.querySelectorAll('.section-title, .section-subtitle, .hero-title, .hero-subtitle');

revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.8s ease';
    el.style.transitionDelay = `${index * 0.1}s`;
    
    observer.observe(el);
});

// Add scrolled-in-view class styles
const scrollStyles = document.createElement('style');
scrollStyles.textContent = `
    .scrolled-in-view {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .service-card, .portfolio-item, .about-content, .contact-content {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease;
    }
    
    .form-group.focused label,
    .form-group.filled label {
        top: -10px;
        font-size: 0.8rem;
        color: #00DDDD;
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
        border-bottom-color: #00DDDD;
    }
    
    /* Mobile-specific improvements */
    @media (max-width: 768px) {
        .service-card, .portfolio-item, .about-content, .contact-content {
            transition: all 0.4s ease;
        }
        
        .floating-card {
            animation-duration: 4s !important;
        }
        
        .marble-layer-1, .marble-layer-2, .marble-layer-3 {
            animation-duration: 10s !important;
        }
    }
`;
document.head.appendChild(scrollStyles);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.section-title, .section-subtitle').forEach(el => {
            if (elementInView(el)) {
                el.classList.add('scrolled-in-view');
            }
        });
    }, 500);
});

// Responsive behavior on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.classList.remove('nav-open');
    }
});

// Improve performance on mobile devices
if ('ontouchstart' in window) {
    // Disable hover effects on touch devices
    document.documentElement.classList.add('touch-device');
    
    // Add touch device styles
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        .touch-device .service-card:hover,
        .touch-device .portfolio-item:hover,
        .touch-device .floating-card:hover {
            transform: none !important;
        }
        
        .touch-device .marble-btn:active,
        .touch-device .glass-btn:active {
            transform: scale(0.95) !important;
        }
    `;
    document.head.appendChild(mobileStyles);
}

// Optimize animations for reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reducedMotionStyles = document.createElement('style');
    reducedMotionStyles.textContent = `
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(reducedMotionStyles);
}

console.log('SafeSiteSolutions - Mobile-optimized website loaded successfully! 🚀📱');
