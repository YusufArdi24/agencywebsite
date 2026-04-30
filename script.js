/* ===== INITIALIZE AOS (ANIMATE ON SCROLL) ===== */
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Initialize other functions
    initHamburgerMenu();
    initActiveNavLink();
    initPortfolioFilter();
    initContactForm();
    initFAQAccordion();
});

/* ===== HAMBURGER MENU ===== */
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/* ===== ACTIVE NAV LINK ===== */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentLocation = location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const linkFile = href.split('/').pop();
        
        if (linkFile === currentLocation || (currentLocation === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ===== PORTFOLIO FILTER ===== */
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (!filterBtns || !portfolioItems) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-filter') === filterValue) {
                    item.style.display = 'block';
                    // Trigger animation
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = '';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* ===== CONTACT FORM VALIDATION ===== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Reset messages
        clearErrors();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();
        const agree = document.getElementById('agree').checked;

        // Validation
        let isValid = true;

        // Validate name
        if (!name) {
            showError('nameError', 'Nama harus diisi');
            isValid = false;
        } else if (name.length < 3) {
            showError('nameError', 'Nama minimal 3 karakter');
            isValid = false;
        }

        // Validate email
        if (!email) {
            showError('emailError', 'Email harus diisi');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Format email tidak valid');
            isValid = false;
        }

        // Validate phone (if provided)
        if (phone && !isValidPhone(phone)) {
            showError('phoneError', 'Format nomor telepon tidak valid');
            isValid = false;
        }

        // Validate service
        if (!service) {
            showError('serviceError', 'Pilih layanan yang dibutuhkan');
            isValid = false;
        }

        // Validate message
        if (!message) {
            showError('messageError', 'Pesan harus diisi');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Pesan minimal 10 karakter');
            isValid = false;
        }

        // Validate agreement
        if (!agree) {
            showError('agreeError', 'Anda harus setuju dengan kebijakan');
            isValid = false;
        }

        // If valid, show success message
        if (isValid) {
            showSuccessMessage(form);
            form.reset();
            document.getElementById('agree').checked = false;
        }
    });
}

// Validation helper functions
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.length >= 10;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.classList.remove('show');
    });
}

function showSuccessMessage(form) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.innerHTML = '✓ Pesan Anda telah berhasil dikirim! Kami akan menghubungi Anda segera.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.innerHTML = '';
            formMessage.classList.remove('success');
        }, 5000);
    }
}

/* ===== FAQ ACCORDION ===== */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (!faqItems) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (!question) return;

        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* ===== SCROLL ANIMATION FOR MICRO-INTERACTIONS ===== */
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

/* ===== BUTTON HOVER MICRO-INTERACTION ===== */
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ===== CARD HOVER EFFECT ===== */
const cards = document.querySelectorAll('.service-card, .stat-card, .team-card, .blog-card, .portfolio-item');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ===== NEWSLETTER FORM ===== */
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const btn = this.querySelector('button');
        
        if (emailInput.value) {
            // Show success state
            btn.textContent = '✓ Berhasil Subscribe';
            btn.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                emailInput.value = '';
                btn.textContent = 'Subscribe';
                btn.style.backgroundColor = '';
            }, 2000);
        }
    });
}

/* ===== SEARCH FORM ===== */
const searchForm = document.querySelector('.search-form');
if (searchForm) {
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchInput = this.querySelector('input[type="text"]');
        
        if (searchInput.value) {
            // In real implementation, this would search articles
            alert('Pencarian untuk: ' + searchInput.value);
        }
    });
}

/* ===== PARALLAX EFFECT (Optional Enhancement) ===== */
window.addEventListener('scroll', function() {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage && window.innerWidth > 768) {
        const scrollY = window.scrollY;
        heroImage.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

/* ===== COUNTERS ANIMATION (For Stats) ===== */
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        
        const updateCount = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = stat.textContent; // Keep original
            }
        };
        
        // Only animate once when visible
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.unobserve(stat);
            }
        });
        
        observer.observe(stat);
    });
}

// Call counter animation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateCounters);
} else {
    animateCounters();
}

/* ===== UTILITY: CONSOLE MESSAGE ===== */
console.log('%c🎨 Welcome to DesignHub Website', 'font-size: 16px; font-weight: bold; color: #0066ff;');
console.log('%cBuilt with HTML5, CSS3 & Modern JavaScript', 'font-size: 12px; color: #666;');
console.log('%cLibraries: AOS, Font Awesome, Google Fonts, Swiper.js', 'font-size: 11px; color: #999;');
