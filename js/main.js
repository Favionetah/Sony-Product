document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText);

    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: isTouchDevice ? 0.8 : 1.2,
        effects: !isTouchDevice,
        normalizeScroll: true
    });

    initHeroAnimations();
    initProductRotation();
    initFeaturesAnimations();
    initLifestyleAnimations();
    initExperienceAnimations();
    initNavigation();
    initFormHandler();
    initColorSwitcher();

    function initHeroAnimations() {
        const titleLines = document.querySelectorAll('.title-line');
        
        if (titleLines.length > 0) {
            const split = new SplitText('.hero-title', { type: "words" });
            
            const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
            
            heroTl.from(split.words, {
                y: 100,
                opacity: 0,
                rotateX: -90,
                stagger: 0.05,
                duration: 1.2
            })
            .to('.hero-tag', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.8")
            .to('.hero-subtitle', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.5")
            .to('.hero-cta', {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.6")
            .to('.product-img.active', {
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "power3.out"
            }, "-=1")
            .to('.scroll-indicator', {
                opacity: 1,
                duration: 1,
                ease: "power2.out"
            }, "-=0.5");

            gsap.to('.product-glow', {
                scale: 1.2,
                opacity: 0.8,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
            
        }

        const heroImages = document.querySelectorAll('.product-img');
        if (heroImages.length > 1) {
            gsap.to(".hero-product", {
                scrollTrigger: {
                    trigger: "#hero",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                },
                y: 100,
                opacity: 0.3,
                scale: 0.9
            });
        }
    }

    function initProductRotation() {
        const rotationImgs = document.querySelectorAll('.rotation-img');
        
        if (rotationImgs.length > 0) {
            gsap.set(rotationImgs, { opacity: 0, scale: 0.8 });
            
            const activeImg = document.querySelector('.rotation-img[data-angle="front"]');
            if (activeImg) gsap.to(activeImg, { opacity: 1, scale: 1, duration: 0.6 });
            
            gsap.to(".rotation-showcase", {
                scrollTrigger: {
                    trigger: "#rotation",
                    start: "top 60%",
                    end: "bottom 60%",
                    scrub: 1,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const angles = ['front', '45deg', '90deg'];
                        const index = Math.min(Math.floor(progress * 3), 2);
                        
                        rotationImgs.forEach((img, i) => {
                            const isActive = i === index;
                            gsap.to(img, {
                                opacity: isActive ? 1 : 0,
                                scale: isActive ? 1 : 0.9,
                                duration: 0.4,
                                ease: "power2.out"
                            });
                        });
                    }
                }
            });

            gsap.from('.rotation-header', {
                scrollTrigger: {
                    trigger: '#rotation',
                    start: "top 70%"
                },
                y: 60,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        }

        const productDetailImg = document.querySelector('.product-detail-img');
        if (productDetailImg) {
            gsap.to(productDetailImg, {
                scrollTrigger: {
                    trigger: '#product',
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                },
                y: -30,
                scale: 1.05,
                rotation: -2
            });
        }

        gsap.from('.product-info > *', {
            scrollTrigger: {
                trigger: '#product',
                start: "top 60%"
            },
            y: 40,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out"
        });
    }

    function initFeaturesAnimations() {
        const featureCards = document.querySelectorAll('.feature-card');
        
        featureCards.forEach((card, i) => {
            gsap.to(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out"
            });
        });

        gsap.from('.section-header', {
            scrollTrigger: {
                trigger: '#features',
                start: "top 70%"
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    }

    function initLifestyleAnimations() {
        const lifestyleSections = document.querySelectorAll('.lifestyle-section');
        
        lifestyleSections.forEach((section) => {
            const text = section.querySelector('.lifestyle-text');
            const image = section.querySelector('.lifestyle-image');
            
            if (text) {
                gsap.from(text, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 60%"
                    },
                    x: -50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            }
            
            if (image) {
                gsap.from(image, {
                    scrollTrigger: {
                        trigger: section,
                        start: "top 60%"
                    },
                    x: 50,
                    opacity: 0,
                    scale: 0.95,
                    duration: 1,
                    ease: "power3.out"
                });
            }
        });
    }

    function initExperienceAnimations() {
        const expImages = document.querySelectorAll('.exp-img');
        
        if (expImages.length > 0) {
            gsap.set(expImages, {
                scale: 0.8,
                opacity: 0,
                filter: "blur(10px)",
                z: -50
            });

            gsap.to(expImages, {
                scrollTrigger: {
                    trigger: '#experience',
                    start: "top 60%",
                    end: "bottom center",
                    scrub: 1
                },
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                z: 0,
                stagger: 0.15,
                duration: 1.5,
                ease: "power3.out"
            });

            if (!isTouchDevice) {
                gsap.to(expImages, {
                    scrollTrigger: {
                        trigger: '#experience',
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1
                    },
                    y: -50,
                    rotateY: (i) => (i - 1) * 15,
                    stagger: 0.1
                });
            }

            gsap.from('.experience-caption', {
                scrollTrigger: {
                    trigger: '#experience',
                    start: "bottom 70%"
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });
        }
    }

    function initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link, .btn-nav');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    smoother.scrollTo(href, true, "top 80");
                }
            });
        });

        let lastScroll = 0;
        const navHeader = document.querySelector('.nav-header');
        
        ScrollTrigger.create({
            start: "top -80",
            onUpdate: (self) => {
                const scrollY = window.scrollY;
                
                if (scrollY > 100) {
                    if (scrollY > lastScroll) {
                        gsap.to(navHeader, {
                            y: -100,
                            duration: 0.3,
                            ease: "power2.out"
                        });
                    } else {
                        gsap.to(navHeader, {
                            y: 0,
                            duration: 0.3,
                            ease: "power2.out"
                        });
                    }
                } else {
                    gsap.to(navHeader, {
                        y: 0,
                        duration: 0.3
                    });
                }
                lastScroll = scrollY;
            }
        });
    }

    function initFormHandler() {
        const form = document.getElementById('reserve-form');
        const feedback = document.getElementById('form-feedback');
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                gsap.to(form, {
                    opacity: 0,
                    y: -30,
                    duration: 0.5,
                    ease: "power2.out",
                    onComplete: () => {
                        form.style.display = 'none';
                        feedback.classList.add('visible');
                        
                        gsap.fromTo(feedback, 
                            { opacity: 0, y: 30 },
                            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
                        );
                        
                        gsap.from('.success-icon', {
                            scale: 0,
                            rotation: -180,
                            duration: 1,
                            ease: "back.out(1.7)"
                        });
                    }
                });
            });
        }
    }

    function initColorSwitcher() {
        const colorBtns = document.querySelectorAll('.color-btn');
        
        const colorMap = {
            black: {
                hero: 'assets/images/hero/xm5_black.png',
                front: 'assets/images/products/sony-xm5-black-front.png',
                front45: 'assets/images/products/sony-xm5-black-45deg.png',
                front90: 'assets/images/products/sony-xm5-black-90deg.png',
                case: 'assets/images/products/case_xm5_black.png'
            },
            blue: {
                hero: 'assets/images/hero/xm5_blue.png',
                front: 'assets/images/products/sony-xm5-blue-front.png',
                front45: 'assets/images/products/sony-xm5-blue-45deg.png',
                front90: 'assets/images/products/sony-xm5-blue-90deg.png',
                case: 'assets/images/products/case_xm5_blue.png'
            },
            white: {
                hero: 'assets/images/hero/xm5_white.png',
                front: 'assets/images/products/sony-xm5-white-front.png',
                front45: 'assets/images/products/sony-xm5-white-45deg.png',
                front90: 'assets/images/products/sony-xm5-white-90deg.png',
                case: 'assets/images/products/case_xm5_white.png'
            },
            pink: {
                hero: 'assets/images/hero/xm5_pink.png',
                front: 'assets/images/products/sony-xm5-pink-front.png',
                front45: 'assets/images/products/sony-xm5-pink-45deg.png',
                front90: 'assets/images/products/sony-xm5-pink-90deg.png',
                case: 'assets/images/products/case_xm5_pink.png'
            }
        };

        colorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const color = btn.dataset.color;
                const assets = colorMap[color];
                
                colorBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const heroImgs = document.querySelectorAll('.product-img');
                heroImgs.forEach(img => {
                    if (img.dataset.color === color) {
                        gsap.to(img, {
                            opacity: 1,
                            scale: 1,
                            duration: 0.6,
                            ease: "power2.out"
                        });
                    } else {
                        gsap.to(img, {
                            opacity: 0,
                            scale: 0.9,
                            duration: 0.6,
                            ease: "power2.out"
                        });
                    }
                });

                const detailImg = document.querySelector('.product-detail-img');
                if (detailImg) {
                    gsap.to(detailImg, {
                        opacity: 0,
                        scale: 0.9,
                        duration: 0.3,
                        onComplete: () => {
                            detailImg.src = assets.front;
                            gsap.to(detailImg, {
                                opacity: 1,
                                scale: 1,
                                duration: 0.4,
                                ease: "power2.out"
                            });
                        }
                    });
                }

                const rotationImgs = document.querySelectorAll('.rotation-img');
                rotationImgs.forEach(img => {
                    const angle = img.dataset.angle;
                    let src = assets.front;
                    if (angle === '45deg') src = assets.front45;
                    if (angle === '90deg') src = assets.front90;
                    
                    img.src = src;
                });

                const caseImgs = document.querySelectorAll('.exp-img');
                caseImgs.forEach(img => {
                    if (img.dataset.color === color) {
                        gsap.to(img, {
                            opacity: 1,
                            scale: 1,
                            zIndex: 10,
                            duration: 0.4,
                            ease: "power2.out"
                        });
                    } else {
                        gsap.to(img, {
                            opacity: 0.5,
                            scale: 0.9,
                            zIndex: 1,
                            duration: 0.4
                        });
                    }
                });
            });
        });

        const defaultCase = document.querySelector('.exp-img[data-color="black"]');
        if (defaultCase) {
            gsap.to(defaultCase, { opacity: 1, scale: 1, zIndex: 10, duration: 0 });
        }
    }

    ScrollTrigger.refresh();
});