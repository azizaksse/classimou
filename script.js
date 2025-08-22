// Mobile Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Prevent body scroll when mobile menu is open
hamburger.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formEntries = Object.fromEntries(formData);
        
        // Simple validation
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const service = this.querySelector('select').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !phone || !service || !message) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }
        
        // Show success message
        alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
        this.reset();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .gallery-item, .contact-item, .about-text, .about-image');
    animateElements.forEach(el => observer.observe(el));
});

// Gallery item click handling
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const costumeName = this.querySelector('span').textContent;
        alert(`اكتشف المزيد عن: ${costumeName}\nاتصل بنا للحصول على تفاصيل أكثر!`);
    });
});

// Mobile Touch Improvements
let touchStartX = 0;
let touchEndX = 0;

// Swipe to close mobile menu
document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && navMenu.classList.contains('active')) {
            // Swipe left - close menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// Mobile orientation change handling
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        if (navMenu.classList.contains('active')) {
            navMenu.style.left = '0';
        }
    }, 100);
});

// Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Dynamic copyright year
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const copyrightText = document.querySelector('.footer-bottom p');
    if (copyrightText) {
        copyrightText.innerHTML = `&copy; ${currentYear} Classimo. جميع الحقوق محفوظة.`;
    }
});

// Loading screen (optional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Scroll to top functionality
let scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.setAttribute('class', 'scroll-to-top');
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
    color: var(--dark-bg);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    z-index: 1000;
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'translateY(-3px) scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
});

// Add CSS variables to root for JavaScript usage
document.documentElement.style.setProperty('--primary-color', '#d4af37');
document.documentElement.style.setProperty('--secondary-color', '#b8941f');
document.documentElement.style.setProperty('--dark-bg', '#1a1a1a');

// Performance optimization: Lazy loading for images when added
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            observer.unobserve(img);
        }
    });
});

// Initialize lazy loading for any future images
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hide');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
});

// FAQ Functionality
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});

// Enhanced Contact Form
const enhancedContactForm = document.querySelector('.contact-form form');
if (enhancedContactForm) {
    enhancedContactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'جاري الإرسال...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            alert('تم إرسال رسالتك بنجاح! سنتواصل معك خلال 24 ساعة.');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Smooth Pricing Card Animations
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    const pricingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    });
    
    pricingCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease';
        pricingObserver.observe(card);
    });
});

// WhatsApp Button Analytics (Optional)
document.querySelector('.whatsapp-btn')?.addEventListener('click', () => {
    console.log('WhatsApp button clicked - Customer initiated contact');
});

// Enhanced Navigation for Mobile
const hamburgerMenu = document.querySelector('.hamburger');
const navMenuEnhanced = document.querySelector('.nav-menu');

if (hamburgerMenu && navMenuEnhanced) {
    hamburgerMenu.addEventListener('click', () => {
        hamburgerMenu.classList.toggle('active');
        navMenuEnhanced.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburgerMenu.contains(e.target) && !navMenuEnhanced.contains(e.target)) {
            hamburgerMenu.classList.remove('active');
            navMenuEnhanced.classList.remove('active');
        }
    });
}

// Add smooth reveal animations to sections
const revealSections = document.querySelectorAll('.pricing, .size-guide, .faq');
revealSections.forEach(section => {
    observer.observe(section);
});

// Enhanced scroll effects
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

// Suits Gallery Slider
document.addEventListener('DOMContentLoaded', () => {
    const suitsSlider = document.querySelector('.suits-slider');
    if (!suitsSlider) return;
    
    const suitImages = suitsSlider.querySelectorAll('.suit-image');
    const dots = suitsSlider.querySelectorAll('.dot');
    const prevBtn = suitsSlider.querySelector('.prev-btn');
    const nextBtn = suitsSlider.querySelector('.next-btn');
    
    let currentSlide = 0;
    const totalSlides = suitImages.length;
    
    // Auto-slide every 4 seconds
    let autoSlideInterval;
    
    function showSlide(index) {
        // Remove active class from all images and dots
        suitImages.forEach(img => img.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current slide
        suitImages[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        showSlide(next);
    }
    
    function prevSlide() {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prev);
    }
    
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000);
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners
    nextBtn?.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });
    
    prevBtn?.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    // Pause auto-slide on hover
    suitsSlider.addEventListener('mouseenter', stopAutoSlide);
    suitsSlider.addEventListener('mouseleave', startAutoSlide);
    
    // Start auto-slide
    startAutoSlide();
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    suitsSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    suitsSlider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left, go to next
            } else {
                prevSlide(); // Swipe right, go to previous
            }
            stopAutoSlide();
            startAutoSlide();
        }
    }
});

// Night Mode Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const nightModeToggle = document.getElementById('nightModeToggle');
    const body = document.documentElement;
    
    if (!nightModeToggle) return;
    
    // Check for saved night mode preference
    const savedMode = localStorage.getItem('nightMode');
    if (savedMode === 'enabled') {
        body.classList.add('night-mode');
        nightModeToggle.classList.add('active');
        updateToggleIcon(true);
    }
    
    // Night mode toggle event listener
    nightModeToggle.addEventListener('click', () => {
        const isNightMode = body.classList.contains('night-mode');
        
        if (isNightMode) {
            // Switch to normal mode
            body.classList.remove('night-mode');
            nightModeToggle.classList.remove('active');
            localStorage.setItem('nightMode', 'disabled');
            updateToggleIcon(false);
        } else {
            // Switch to night mode
            body.classList.add('night-mode');
            nightModeToggle.classList.add('active');
            localStorage.setItem('nightMode', 'enabled');
            updateToggleIcon(true);
        }
        
        // Add a subtle animation to indicate the change
        body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            body.style.transition = '';
        }, 300);
    });
    
    // Update toggle icon based on mode
    function updateToggleIcon(isNightMode) {
        const icon = nightModeToggle.querySelector('i');
        if (icon) {
            if (isNightMode) {
                icon.className = 'fas fa-sun';
                nightModeToggle.title = 'وضع نهاري';
            } else {
                icon.className = 'fas fa-moon';
                nightModeToggle.title = 'وضع ليلي';
            }
        }
    }
    
    // Auto night mode based on time (optional feature)
    function autoNightMode() {
        const hour = new Date().getHours();
        const isNightTime = hour >= 20 || hour <= 6;
        
        // Only auto-enable if user hasn't manually set a preference
        if (!localStorage.getItem('nightMode') && isNightTime) {
            body.classList.add('night-mode');
            nightModeToggle.classList.add('active');
            updateToggleIcon(true);
        }
    }
    
    // Uncomment the line below to enable auto night mode
    // autoNightMode();
});
