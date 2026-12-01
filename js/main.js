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
    initLanguageToggle();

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

    function initLanguageToggle() {
        const btn = document.getElementById('lang-toggle');
        if (!btn) return;

        const translations = {
            en: {
                'nav.product': 'Product', 'nav.features': 'Features', 'nav.experience': 'Experience', 'nav.reserve': 'Reserve',
                'hero.tag': 'All New', 'hero.title1': 'Beyond', 'hero.title2': 'Silence.',
                'hero.subtitle': 'The WH-1000XM5. Silence, redefined.', 'hero.reserve': 'Reserve Now', 'hero.learn': 'Learn More', 'hero.scroll': 'Scroll to explore',
                'product.tag': 'Design', 'product.title': 'Crafted for<br>perfection.', 'product.desc': 'Every curve, every detail — designed for the ultimate listening experience. Lightweight, comfortable, unmistakably premium.',
                'rotation.tag': '360° View', 'rotation.title': 'Every angle,<br>perfected.',
                'features.tag': 'Technology', 'features.title': 'Industry-leading<br>noise cancellation.',
                'features.f1.title': 'Integrated Processor V1', 'features.f1.desc': 'Unlocks the full potential of our HD Noise Cancelling Processor QN1.',
                'features.f2.title': '30-Hour Battery', 'features.f2.desc': 'Enough power for even long trips. Quick charge: 3 hours in 3 minutes.',
                'features.f3.title': 'Crystal Calls', 'features.f3.desc': 'Precise Voice Pickup Technology with AI-based noise reduction.',
                'features.f4.title': 'Hi-Res Audio', 'features.f4.desc': '30mm drivers deliver exceptional clarity across all frequencies.',
                'life1.tag': 'Noise Cancellation', 'life1.title': 'Your world,<br>silent.', 'life1.desc': "Block out the chaos. Whether you're on a flight, in a busy café, or navigating a crowded city — immerse yourself in your music without interruption.",
                'life2.tag': 'Comfort', 'life2.title': 'All-day<br>comfort.', 'life2.desc': 'Designed for extended listening. Soft, pressure-relieving ear cushions and a lightweight frame let you enjoy your music for hours without fatigue.',
                'life3.tag': 'Commute', 'life3.title': 'Your perfect<br>companion.', 'life3.desc': 'From morning commutes to cross-country flights. 30-hour battery, premium case, and smart features that adapt to your environment wherever you go.',
                'exp.tag': 'Experience', 'exp.title': 'Designed to<br>fit you.', 'exp.caption': 'Premium carry case included',
                'cta.tag': 'Limited Release', 'cta.title': 'Be the first.', 'cta.subtitle': 'Reserve your WH-1000XM5 and be among the first to experience true silence.',
                'form.name': 'Nombre/s', 'form.last1': 'Apellido Paterno', 'form.last2': 'Apellido Materno', 'form.email': 'Correo electronico', 'form.phone': 'Telefono Celular',
                'form.select': 'Select your color', 'form.black': 'Black — $399.99', 'form.blue': 'Blue — $399.99', 'form.white': 'White — $399.99', 'form.pink': 'Pink — $399.99',
                'form.submit': 'Reserve Now', 'success.title': "You're on the list!", 'success.desc': "We'll notify you when WH-1000XM5 is available.",
                'footer.privacy': 'Privacy', 'footer.terms': 'Terms', 'footer.support': 'Support'
            },
            es: {
                'nav.product': 'Producto', 'nav.features': 'Funciones', 'nav.experience': 'Experiencia', 'nav.reserve': 'Reservar',
                'hero.tag': 'Todo Nuevo', 'hero.title1': 'Más allá', 'hero.title2': 'del silencio.',
                'hero.subtitle': 'Los WH-1000XM5. El silencio, redefinido.', 'hero.reserve': 'Reservar ahora', 'hero.learn': 'Saber más', 'hero.scroll': 'Desplázate para explorar',
                'product.tag': 'Diseño', 'product.title': 'Creado para la<br>perfección.', 'product.desc': 'Cada curva, cada detalle — diseñado para la mejor experiencia de escucha. Ligero, cómodo, inconfundiblemente premium.',
                'rotation.tag': 'Vista 360°', 'rotation.title': 'Cada ángulo,<br>perfeccionado.',
                'features.tag': 'Tecnología', 'features.title': 'Cancelación de ruido<br>líder en la industria.',
                'features.f1.title': 'Procesador Integrado V1', 'features.f1.desc': 'Desbloquea todo el potencial de nuestro procesador HD de cancelación de ruido QN1.',
                'features.f2.title': 'Batería de 30 horas', 'features.f2.desc': 'Energía suficiente incluso para viajes largos. Carga rápida: 3 horas en 3 minutos.',
                'features.f3.title': 'Llamadas nítidas', 'features.f3.desc': 'Tecnología Precise Voice Pickup con reducción de ruido basada en IA.',
                'features.f4.title': 'Audio Hi-Res', 'features.f4.desc': 'Controladores de 30 mm que ofrecen una claridad excepcional en todas las frecuencias.',
                'life1.tag': 'Cancelación de ruido', 'life1.title': 'Tu mundo,<br>en silencio.', 'life1.desc': 'Bloquea el caos. Ya sea en un vuelo, en una cafetería concurrida o en una ciudad llena de gente — sumérgete en tu música sin interrupciones.',
                'life2.tag': 'Comodidad', 'life2.title': 'Comodidad<br>todo el día.', 'life2.desc': 'Diseñado para escuchar durante horas. Almohadillas suaves que alivian la presión y una estructura ligera para disfrutar sin fatiga.',
                'life3.tag': 'Desplazamientos', 'life3.title': 'Tu compañero<br>perfecto.', 'life3.desc': 'Desde el trayecto diario hasta vuelos largos. Batería de 30 horas, estuche premium y funciones inteligentes que se adaptan a tu entorno.',
                'exp.tag': 'Experiencia', 'exp.title': 'Diseñado para<br>adaptarse a ti.', 'exp.caption': 'Estuche premium incluido',
                'cta.tag': 'Lanzamiento limitado', 'cta.title': 'Sé el primero.', 'cta.subtitle': 'Reserva tus WH-1000XM5 y sé de los primeros en experimentar el verdadero silencio.',
                'form.name': 'Nombre/s', 'form.last1': 'Apellido Paterno', 'form.last2': 'Apellido Materno', 'form.email': 'Correo electrónico', 'form.phone': 'Teléfono Celular',
                'form.select': 'Selecciona tu color', 'form.black': 'Negro — $399.99', 'form.blue': 'Azul — $399.99', 'form.white': 'Blanco — $399.99', 'form.pink': 'Rosa — $399.99',
                'form.submit': 'Reservar ahora', 'success.title': '¡Estás en la lista!', 'success.desc': 'Te avisaremos cuando los WH-1000XM5 estén disponibles.',
                'footer.privacy': 'Privacidad', 'footer.terms': 'Términos', 'footer.support': 'Soporte'
            }
        };

        let currentLang = localStorage.getItem('site-lang') || 'en';

        const applyLang = (lang) => {
            const dict = translations[lang];
            document.documentElement.lang = lang;

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key] !== undefined) el.textContent = dict[key];
            });

            document.querySelectorAll('[data-i18n-html]').forEach(el => {
                const key = el.getAttribute('data-i18n-html');
                if (dict[key] !== undefined) el.innerHTML = dict[key];
            });

            btn.textContent = lang === 'en' ? 'ES' : 'EN';
            btn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
            localStorage.setItem('site-lang', lang);
            currentLang = lang;
        };

        btn.addEventListener('click', () => {
            applyLang(currentLang === 'en' ? 'es' : 'en');
            ScrollTrigger.refresh();
        });

        applyLang(currentLang);
    }

    ScrollTrigger.refresh();
});