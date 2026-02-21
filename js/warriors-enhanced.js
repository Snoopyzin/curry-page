// ===================================
// WARRIORS ENHANCED JAVASCRIPT
// Advanced Interactivity & Effects
// ===================================

(function() {
    'use strict';

    // ===================================
    // PAGE LOADER
    // ===================================
    window.addEventListener('load', function() {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 1000);
        }
    });

    // ===================================
    // PARALLAX SCROLL EFFECTS (Disabled on Mobile)
    // ===================================
    function parallaxEffect() {
        // Disable parallax on mobile to prevent bugs
        if (window.innerWidth < 768) return;
        
        const scrolled = window.pageYOffset;
        
        // Light parallax for hero images only (reduced effect)
        const heroImages = document.querySelectorAll('.hero-image-main, .hero-image-secondary, .hero-image-small');
        heroImages.forEach((img, index) => {
            const speed = (index + 1) * 0.05; // Reduced from 0.3 to 0.05
            img.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    // ===================================
    // SCROLL REVEAL ANIMATIONS (Simplified on Mobile)
    // ===================================
    function revealOnScroll() {
        const isMobile = window.innerWidth < 768;
        const reveals = document.querySelectorAll('.impact-card, .achievement-card, .stat-card, .gallery-item, .work-item-enhanced, .curiosity-item, .faq-item');
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100 && elementBottom > 0) {
                // On mobile, just add active class without scroll-animate
                if (isMobile) {
                    element.classList.add('active');
                } else {
                    element.classList.add('scroll-animate', 'active');
                }
            }
        });
    }

    // ===================================
    // ANIMATED COUNTER
    // ===================================
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;
        
        counters.forEach(counter => {
            if (counter.classList.contains('counted')) return;
            
            const elementTop = counter.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                counter.classList.add('counted');
                const target = parseInt(counter.getAttribute('data-value')) || parseInt(counter.innerText);
                const increment = target / speed;
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCounter();
            }
        });
    }

    // ===================================
    // ENHANCED NAVBAR SCROLL
    // ===================================
    function enhancedNavbar() {
        const header = document.querySelector('.header-main');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 5px 40px rgba(0, 107, 182, 0.4)';
        } else {
            header.style.padding = '20px 0';
            header.style.boxShadow = '0 5px 30px rgba(0, 107, 182, 0.2)';
        }
    }

    // ===================================
    // CURSOR TRAIL EFFECT (Disabled - Performance)
    // ===================================
    function createCursorTrail() {
        // Disabled for better performance
        return;
    }

    // ===================================
    // 3D TILT EFFECT ON CARDS (Disabled by user request)
    // ===================================
    function tiltEffect() {
        // Disabled - user doesn't like this effect
        return;
    }

    // ===================================
    // CARD MOUSE PARALLAX EFFECT (No 3D Tilt)
    // ===================================
    function cardMouseParallax() {
        const cards = document.querySelectorAll('.impact-card, .achievement-card, .work-item-enhanced, .gallery-item');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const deltaX = (x - centerX) / centerX;
                const deltaY = (y - centerY) / centerY;
                
                // Only translate, no rotation (no 3D tilt)
                const moveX = deltaX * 10;
                const moveY = deltaY * 10;
                
                card.style.transform = `translate(${moveX}px, ${moveY}px) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = '';
            });
        });
    }

    // ===================================
    // ENHANCED SCROLL ANIMATIONS
    // ===================================
    function enhancedScrollAnimations() {
        const elements = document.querySelectorAll('.section-title-large, .hero-title, .impact-card, .achievement-card');
        
        elements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 50) {
                setTimeout(() => {
                    element.classList.add('active');
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }

    // ===================================
    // GLOW EFFECT ON HOVER
    // ===================================
    function glowOnHover() {
        const glowElements = document.querySelectorAll('.logo-gsw, .achievement-icon, .impact-icon');
        
        glowElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.filter = 'drop-shadow(0 0 20px rgba(255, 199, 44, 1)) brightness(1.3)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.filter = '';
            });
        });
    }

    // ===================================
    // LIGHT PARTICLE EFFECT
    // ===================================
    function lightParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';
        heroSection.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
        
        const particles = [];
        const particleCount = 30; // Very light
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? 'rgba(0, 107, 182, 0.3)' : 'rgba(255, 199, 44, 0.3)';
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    // ===================================
    // DYNAMIC GRADIENT BACKGROUND (Disabled - Performance)
    // ===================================
    function dynamicGradient() {
        // Disabled for better performance
        return;
    }

    // ===================================
    // GLITCH TEXT EFFECT (Disabled - Causes bugs)
    // ===================================
    function glitchEffect() {
        // Disabled to prevent HTML structure breaking
        return;
    }

    // ===================================
    // FLOATING ELEMENTS (Disabled - Performance)
    // ===================================
    function floatingElements() {
        // Disabled for better performance
        return;
    }

    // ===================================
    // RIPPLE EFFECT ON CLICK
    // ===================================
    function rippleEffect() {
        const buttons = document.querySelectorAll('.btn-primary, .cta-button, .social-icon');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 199, 44, 0.5)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s ease-out';
                ripple.style.pointerEvents = 'none';
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
        
        // Add ripple animation CSS
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ===================================
    // SMOOTH SCROLL WITH EASING
    // ===================================
    function enhancedSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 1000;
                    let start = null;
                    
                    function easeInOutCubic(t) {
                        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
                    }
                    
                    function animation(currentTime) {
                        if (start === null) start = currentTime;
                        const timeElapsed = currentTime - start;
                        const progress = Math.min(timeElapsed / duration, 1);
                        const ease = easeInOutCubic(progress);
                        
                        window.scrollTo(0, startPosition + distance * ease);
                        
                        if (timeElapsed < duration) {
                            requestAnimationFrame(animation);
                        }
                    }
                    
                    requestAnimationFrame(animation);
                }
            });
        });
    }

    // ===================================
    // IMAGE LAZY LOADING WITH FADE
    // ===================================
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '0';
                    img.src = img.dataset.src;
                    img.onload = () => {
                        img.style.transition = 'opacity 0.5s ease';
                        img.style.opacity = '1';
                    };
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    // ===================================
    // TYPING EFFECT FOR HERO DESCRIPTION (Disabled)
    // ===================================
    function typingEffect() {
        // Disabled for immediate text display
        return;
    }

    // ===================================
    // VIDEO AUTOPLAY ON HOVER
    // ===================================
    function videoHoverEffect() {
        const videos = document.querySelectorAll('.highlight-video iframe');
        
        videos.forEach(video => {
            const container = video.closest('.highlight-video');
            
            container.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });
            
            container.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }

    // ===================================
    // RANDOM STAT FLUCTUATION (Disabled - Confusing)
    // ===================================
    function fluctuateStats() {
        // Disabled - stats shouldn't change randomly
        return;
    }

    // ===================================
    // SCROLL PROGRESS BAR
    // ===================================
    function scrollProgressBar() {
        const progressBar = document.createElement('div');
        progressBar.style.position = 'fixed';
        progressBar.style.top = '0';
        progressBar.style.left = '0';
        progressBar.style.width = '0%';
        progressBar.style.height = '4px';
        progressBar.style.background = 'linear-gradient(90deg, #006BB6, #FFC72C)';
        progressBar.style.zIndex = '10000';
        progressBar.style.transition = 'width 0.1s ease';
        progressBar.style.boxShadow = '0 0 10px rgba(255, 199, 44, 0.5)';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // ===================================
    // INITIALIZE ALL EFFECTS
    // ===================================
    // INITIALIZATION
    // ===================================
    function init() {
        const isMobile = window.innerWidth < 768;
        
        // Scroll-based effects
        window.addEventListener('scroll', () => {
            if (!isMobile) parallaxEffect();
            revealOnScroll();
            animateCounters();
            enhancedNavbar();
            if (!isMobile) enhancedScrollAnimations();
        });
        
        // Initialize only on desktop
        if (!isMobile) {
            createCursorTrail();
            tiltEffect();
            glitchEffect();
            floatingElements();
            rippleEffect();
            cardMouseParallax();
            glowOnHover();
            lightParticles();
        }
        
        // Initialize on all devices
        enhancedSmoothScroll();
        lazyLoadImages();
        if (!isMobile) typingEffect();
        videoHoverEffect();
        if (!isMobile) scrollProgressBar();
        
        // Initial calls
        revealOnScroll();
        animateCounters();
        if (!isMobile) enhancedScrollAnimations();
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
