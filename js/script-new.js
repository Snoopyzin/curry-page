// ===================================
// Modern Curry Site - JavaScript
// ===================================

// ===================================
// Smooth Scroll
// ===================================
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

// ===================================
// Mobile Menu Toggle
// ===================================
const menuToggle = document.getElementById('menuToggle');
const navbarMenu = document.getElementById('navbarMenu');

if (menuToggle && navbarMenu) {
    menuToggle.addEventListener('click', () => {
        navbarMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navbarMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navbarMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

// ===================================
// Scroll to Top Button
// ===================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Header Background on Scroll
// ===================================
const header = document.querySelector('.header-main');

if (header) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            header.style.background = 'rgba(0, 0, 0, 1)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
        }
    });
}

// ===================================
// Parallax Effect on Hero Images (Desktop only)
// ===================================
if (window.innerWidth > 991) {
    const heroImages = document.querySelectorAll('.hero-images > div');
    
    if (heroImages.length > 0) {
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;
            
            heroImages.forEach((img, index) => {
                const speed = (index + 1) * 10;
                const x = mouseX * speed;
                const y = mouseY * speed;
                img.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }
}

// ===================================
// Animate on Scroll
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// First section visible immediately
const firstSection = document.querySelector('.hero-section');
if (firstSection) {
    firstSection.style.opacity = '1';
    firstSection.style.transform = 'translateY(0)';
}

// ===================================
// Toggle FAQ
// ===================================
function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (answer.classList.contains('active')) {
        answer.classList.remove('active');
        icon.classList.remove('fa-minus');
        icon.classList.add('fa-plus');
    } else {
        // Close all other answers
        document.querySelectorAll('.faq-answer').forEach(a => {
            a.classList.remove('active');
        });
        document.querySelectorAll('.faq-question i').forEach(i => {
            i.classList.remove('fa-minus');
            i.classList.add('fa-plus');
        });
        
        // Open clicked answer
        answer.classList.add('active');
        icon.classList.remove('fa-plus');
        icon.classList.add('fa-minus');
    }
}

// Make toggleFAQ available globally
window.toggleFAQ = toggleFAQ;
