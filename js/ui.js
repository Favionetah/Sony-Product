const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

document.addEventListener('DOMContentLoaded', () => {
    if (!isTouchDevice) {
        initCustomCursor();
        initMagneticButtons();
        initHoverEffects();
        initParallax();
    }
    initMobileMenu();
    initColorSwitcherInteractions();
});

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (!cursor || !follower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        document.body.classList.add('cursor-active');
    });
    
    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-active');
    });
    
    function animate() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animate);
    }
    animate();
    
    const interactiveElements = document.querySelectorAll('a, button, input, select, .feature-card, .color-btn, .exp-img');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, {
                scale: 1.5,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(cursor, {
                scale: 0,
                duration: 0.2
            });
        });
        
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, {
                scale: 1,
                backgroundColor: 'transparent',
                duration: 0.3,
                ease: "power2.out"
            });
            gsap.to(cursor, {
                scale: 1,
                duration: 0.2
            });
        });
    });
}

function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.15,
                y: y * 0.15,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
    
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-submit');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(41, 151, 255, 0.3)',
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                boxShadow: 'none',
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
}

function initHoverEffects() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.feature-icon');
            if (icon) {
                gsap.to(icon, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            }
            
            const highlight = card.querySelector('.feature-highlight');
            if (highlight) {
                gsap.to(highlight, {
                    opacity: 1,
                    duration: 0.3
                });
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.feature-icon');
            if (icon) {
                gsap.to(icon, {
                    scale: 1,
                    duration: 0.3
                });
            }
        });
    });
    
    const colorBtns = document.querySelectorAll('.color-btn');
    
    colorBtns.forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.2,
                duration: 0.2,
                ease: "power2.out"
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            if (!btn.classList.contains('active')) {
                gsap.to(btn, {
                    scale: 1,
                    duration: 0.2
                });
            }
        });
        
        btn.addEventListener('click', () => {
            gsap.to(btn, {
                scale: [1.3, 1],
                duration: 0.4,
                ease: "back.out(2)"
            });
        });
    });
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, {
                color: '#ffffff',
                duration: 0.2
            });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                color: 'rgba(255, 255, 255, 0.6)',
                duration: 0.2
            });
        });
    });
    
    const expImages = document.querySelectorAll('.exp-img');
    
    expImages.forEach(img => {
        img.addEventListener('mouseenter', (e) => {
            const rect = img.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const shine = document.createElement('div');
            shine.className = 'img-shine';
            shine.style.cssText = `
                position: absolute;
                top: ${y}px;
                left: ${x}px;
                width: 100px;
                height: 100px;
                background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
                pointer-events: none;
                transform: translate(-50%, -50%);
                z-index: 10;
            `;
            img.parentElement.appendChild(shine);
            
            gsap.to(shine, {
                opacity: 0,
                duration: 0.5,
                onComplete: () => shine.remove()
            });
            
            gsap.to(img, {
                scale: 1.1,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        img.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: img.style.opacity > 0.7 ? 1 : 0.9,
                duration: 0.3
            });
        });
    });
    
    const lifestyleImages = document.querySelectorAll('.lifestyle-img');
    
    lifestyleImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            gsap.to(img, {
                scale: 1.05,
                duration: 0.6,
                ease: "power2.out"
            });
        });
        
        img.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: 1,
                duration: 0.6,
                ease: "power2.out"
            });
        });
    });
}

function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (!menuBtn || !navLinks) return;

    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'primary-nav');
    navLinks.id = 'primary-nav';

    const closeMenu = () => {
        navLinks.classList.remove('is-open');
        menuBtn.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
    };

    const openMenu = () => {
        navLinks.classList.add('is-open');
        menuBtn.classList.add('active');
        menuBtn.setAttribute('aria-expanded', 'true');
    };

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('is-open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) closeMenu();
        });
    });

    document.addEventListener('click', (e) => {
        if (window.innerWidth > 768) return;
        if (!navLinks.classList.contains('is-open')) return;
        if (navLinks.contains(e.target) || menuBtn.contains(e.target)) return;
        closeMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

function initParallax() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const bg = section.querySelector('.section-bg');
        if (bg) {
            gsap.to(bg, {
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                },
                y: -50,
                ease: "none"
            });
        }
    });
    
    const productGlow = document.querySelector('.product-glow');
    if (productGlow) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            gsap.to(productGlow, {
                x: x,
                y: y,
                duration: 1,
                ease: "power2.out"
            });
        });
    }
    
    const lifestyleImages = document.querySelectorAll('.lifestyle-image');
    lifestyleImages.forEach(container => {
        const img = container.querySelector('.lifestyle-img');
        if (img) {
            gsap.to(img, {
                scrollTrigger: {
                    trigger: container,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                },
                y: -30,
                ease: "none"
            });
        }
    });
}

function initColorSwitcherInteractions() {
    const colorBtns = document.querySelectorAll('.color-btn');
    
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => {
                if (b !== btn) {
                    gsap.to(b, {
                        scale: 0.9,
                        duration: 0.2
                    });
                }
            });
            
            gsap.to(btn, {
                scale: [1.4, 1],
                duration: 0.5,
                ease: "back.out(2)"
            });
        });
    });
}