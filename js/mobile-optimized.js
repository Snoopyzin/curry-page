e// ===================================
// MOBILE OPTIMIZATION - JavaScript
// Performance optimizations for mobile devices
// ===================================

// Detect mobile device
const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
};

// ===================================
// Optimize Mobile Menu
// ===================================
if (isMobile()) {
    const menuToggle = document.getElementById('menuToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    const body = document.body;
    
    if (menuToggle && navbarMenu) {
        // Prevent scroll when menu is open
        menuToggle.addEventListener('click', () => {
            const isActive = navbarMenu.classList.contains('active');
            
            if (isActive) {
                navbarMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                body.style.overflow = '';
            } else {
                navbarMenu.classList.add('active');
                menuToggle.classList.add('active');
                body.style.overflow = 'hidden';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
                navbarMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        navbarMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbarMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                body.style.overflow = '';
            });
        });
    }
    
    // ===================================
    // Disable Heavy Animations on Mobile
    // ===================================
    
    // Remove parallax effects
    document.querySelectorAll('.hero-section::before, .hero-section::after').forEach(el => {
        if (el) el.style.display = 'none';
    });
    
    // ===================================
    // Optimize Scroll Performance
    // ===================================
    let ticking = false;
    let lastScrollY = window.pageYOffset;
    
    const header = document.querySelector('.header-main');
    
    const updateHeader = () => {
        const scrollY = window.pageYOffset;
        
        if (scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = '0 5px 30px rgba(255, 199, 44, 0.3)';
        }
        
        ticking = false;
        lastScrollY = scrollY;
    };
    
    const requestTick = () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    };
    
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // ===================================
    // Lazy Load Images on Mobile
    // ===================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ===================================
    // Optimize Touch Events
    // ===================================
    
    // Prevent double-tap zoom on buttons
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // ===================================
    // Debounce Resize Events
    // ===================================
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Recalculate layout if needed
            if (window.innerWidth <= 768) {
                document.body.classList.add('mobile-view');
            } else {
                document.body.classList.remove('mobile-view');
            }
        }, 250);
    }, { passive: true });
    
    // ===================================
    // Optimize Smooth Scroll for Mobile
    // ===================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header ? header.offsetHeight : 60;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // Reduce Animation Frequency (apenas se usuário preferir)
    // ===================================
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (reduceMotion.matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        document.querySelectorAll('*').forEach(el => {
            el.style.animationDuration = '0.01ms';
            el.style.transitionDuration = '0.01ms';
        });
    } else {
        // Garantir que as animações tenham durações suaves no mobile
        document.documentElement.style.setProperty('--animation-duration', '0.8s');
    }
    
    // ===================================
    // Optimize Page Loader
    // ===================================
    window.addEventListener('load', () => {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
        
        // Garantir que todas as seções sejam visíveis no mobile
        document.querySelectorAll('section').forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'none';
        });
    });
    
    // ===================================
    // Prevent Horizontal Scroll
    // ===================================
    const preventHorizontalScroll = () => {
        const elements = document.querySelectorAll('*');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.right > window.innerWidth || rect.left < 0) {
                el.style.maxWidth = '100vw';
                el.style.overflowX = 'hidden';
            }
        });
    };
    
    // Run on load
    window.addEventListener('load', preventHorizontalScroll);
    
    // ===================================
    // Add Mobile Class to Body
    // ===================================
    document.body.classList.add('mobile-device');
    
    // ===================================
    // Optimize Video Performance
    // ===================================
    const videos = document.querySelectorAll('video, iframe');
    
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting) {
                if (video.tagName === 'VIDEO') {
                    video.play().catch(() => {});
                }
            } else {
                if (video.tagName === 'VIDEO') {
                    video.pause();
                }
            }
        });
    }, {
        threshold: 0.5
    });
    
    videos.forEach(video => videoObserver.observe(video));
    
    // ===================================
    // Optimize Curiosities Accordion
    // ===================================
    const curiosityQuestions = document.querySelectorAll('.curiosity-question');
    
    curiosityQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const parent = this.parentElement;
            
            // Close all other answers
            document.querySelectorAll('.curiosity-answer').forEach(ans => {
                if (ans !== answer) {
                    ans.style.maxHeight = null;
                    ans.parentElement.classList.remove('active');
                }
            });
            
            // Toggle current answer
            parent.classList.toggle('active');
            
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    
    // ===================================
    // Console Message
    // ===================================
    console.log('Mobile optimizations loaded ✓');
}

// ===================================
// Viewport Height Fix for Mobile Browsers
// ===================================
const setVH = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
};

setVH();
window.addEventListener('resize', setVH, { passive: true });

// ===================================
// Performance Monitoring (Optional)
// ===================================
if (isMobile() && 'PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.duration > 50) {
                console.warn(`Slow operation detected: ${entry.name} - ${entry.duration}ms`);
            }
        }
    });
    
    observer.observe({ entryTypes: ['measure', 'navigation'] });
}
