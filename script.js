document.addEventListener('DOMContentLoaded', function() {
            // Initialize AOS
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                mirror: false
            });

            // Initialize loading screen
            initLoader();
            
            // Initialize all functionality
            initNavigation();
            initHeroSlider();
            initPortfolio();
            initTestimonials();
            initContactForm();
            initParallax();
        });

        // ===== LOADING SCREEN =====
        function initLoader() {
            const loader = document.getElementById('loader');
            const progress = document.getElementById('loaderProgress');
            
            let width = 0;
            const interval = setInterval(() => {
                width += Math.random() * 15;
                if (width >= 100) {
                    width = 100;
                    clearInterval(interval);
                    setTimeout(() => {
                        loader.classList.add('hidden');
                        document.body.style.overflow = 'visible';
                    }, 500);
                }
                progress.style.width = width + '%';
            }, 100);
        }

        // ===== NAVIGATION =====
        function initNavigation() {
            const navbar = document.getElementById('navbar');
            const mobileMenu = document.getElementById('mobileMenu');
            const navLinks = document.getElementById('navLinks');
            const navLinkElements = document.querySelectorAll('.nav-link');

            // Scroll effect
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // Mobile menu toggle
            mobileMenu.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
                navLinks.classList.toggle('active');
            });

            // Close mobile menu on link click
            navLinkElements.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });

            // Active section highlighting
            const sections = document.querySelectorAll('section[id]');
            window.addEventListener('scroll', () => {
                const scrollPos = window.scrollY + 100;
                
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const sectionId = section.getAttribute('id');
                    
                    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                        navLinkElements.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${sectionId}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            });

            // Smooth scroll for navigation links
            navLinkElements.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    
                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // ===== HERO SLIDER =====
        function initHeroSlider() {
            const slides = document.querySelectorAll('.hero-slide');
            let currentSlide = 0;

            function nextSlide() {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }

            // Auto-advance slides
            setInterval(nextSlide, 6000);
        }

        // ===== PORTFOLIO & LIGHTBOX =====
        function initPortfolio() {
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            const lightbox = document.getElementById('lightbox');
            const lightboxImage = document.getElementById('lightboxImage');
            const lightboxClose = document.getElementById('lightboxClose');
            const lightboxPrev = document.getElementById('lightboxPrev');
            const lightboxNext = document.getElementById('lightboxNext');
            
            let currentImageIndex = 0;
            const images = Array.from(portfolioItems).map(item => item.getAttribute('data-image'));

            // Open lightbox
            portfolioItems.forEach((item, index) => {
                item.addEventListener('click', () => {
                    currentImageIndex = index;
                    showLightboxImage();
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
            });

            // Close lightbox
            function closeLightbox() {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'visible';
            }

            lightboxClose.addEventListener('click', closeLightbox);
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });

            // Navigation
            lightboxPrev.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                showLightboxImage();
            });

            lightboxNext.addEventListener('click', () => {
                currentImageIndex = (currentImageIndex + 1) % images.length;
                showLightboxImage();
            });

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('active')) return;
                
                switch(e.key) {
                    case 'Escape':
                        closeLightbox();
                        break;
                    case 'ArrowLeft':
                        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                        showLightboxImage();
                        break;
                    case 'ArrowRight':
                        currentImageIndex = (currentImageIndex + 1) % images.length;
                        showLightboxImage();
                        break;
                }
            });

            function showLightboxImage() {
                lightboxImage.src = images[currentImageIndex];
            }
        }

        // ===== TESTIMONIALS SLIDER =====
        function initTestimonials() {
            const testimonials = document.querySelectorAll('.testimonial');
            const navButtons = document.querySelectorAll('.testimonial-nav button');
            let currentTestimonial = 0;

            function showTestimonial(index) {
                testimonials.forEach((testimonial, i) => {
                    testimonial.classList.toggle('active', i === index);
                });
                
                navButtons.forEach((button, i) => {
                    button.classList.toggle('active', i === index);
                });
            }

            // Navigation buttons
            navButtons.forEach((button, index) => {
                button.addEventListener('click', () => {
                    currentTestimonial = index;
                    showTestimonial(currentTestimonial);
                });
            });

            // Auto-advance testimonials
            setInterval(() => {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(currentTestimonial);
            }, 8000);
        }

        // ===== CONTACT FORM =====
        function initContactForm() {
            const form = document.getElementById('contactForm');
            
            form.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const formData = new FormData(form);
                const submitBtn = form.querySelector('.submit-btn');
                const submitSpan = submitBtn.querySelector('span');
                
                // Validation
                const name = formData.get('name').trim();
                const email = formData.get('email').trim();
                const message = formData.get('message').trim();
                
                if (!name || !email || !message) {
                    showNotification('Please fill in all required fields.', 'error');
                    return;
                }
                
                if (!isValidEmail(email)) {
                    showNotification('Please enter a valid email address.', 'error');
                    return;
                }
                
                // Submit animation
                submitBtn.disabled = true;
                submitSpan.textContent = 'Sending...';
                
                // Simulate form submission
                setTimeout(() => {
                    showNotification('Thank you for your inquiry! We\'ll get back to you within 24 hours.', 'success');
                    form.reset();
                    submitBtn.disabled = false;
                    submitSpan.textContent = 'Send Inquiry';
                }, 2000);
            });
        }

        // ===== PARALLAX EFFECT =====
        function initParallax() {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const heroSlides = document.querySelectorAll('.hero-slide');
                
                heroSlides.forEach(slide => {
                    const speed = 0.5;
                    slide.style.transform = `translateY(${scrolled * speed}px)`;
                });
            });
        }

        // ===== UTILITY FUNCTIONS =====
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            
            // Style the notification
            Object.assign(notification.style, {
                position: 'fixed',
                top: '20px',
                right: '20px',
                padding: '1rem 2rem',
                borderRadius: '8px',
                color: 'white',
                fontSize: '0.9rem',
                zIndex: '9999',
                transform: 'translateX(400px)',
                transition: 'transform 0.3s ease',
                backgroundColor: type === 'success' ? '#d4af37' : '#e74c3c'
            });
            
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            // Remove after delay
            setTimeout(() => {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 4000);
        }

        // ===== LAZY LOADING =====
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // ===== PERFORMANCE OPTIMIZATION =====
        // Throttle scroll events
        function throttle(func, wait) {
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

        // Apply throttling to scroll events
        window.addEventListener('scroll', throttle(() => {
            // Your scroll event handlers here
        }, 16)); // ~60fps
        console.log("create ❤️ by viraj")