   // --- 1. Loading Animation ---
        window.addEventListener('load', () => {
            const loader = document.getElementById('loader');
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 500);
            }, 800);
        });

        // --- 2. Sticky Navbar & Mobile Menu ---
        const navbar = document.getElementById('navbar');
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        // --- 3. Scroll Animations (Intersection Observer) ---
        const scrollElements = document.querySelectorAll('.animate-on-scroll');

        const elementInView = (el, dividend = 1) => {
            const elementTop = el.getBoundingClientRect().top;
            return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
        };

        const displayScrollElement = (element) => {
            element.classList.add('is-visible');
        };

        const handleScrollAnimation = () => {
            scrollElements.forEach((el) => {
                if (elementInView(el, 1.15)) {
                    displayScrollElement(el);
                }
            });
        }

        window.addEventListener('scroll', () => {
            handleScrollAnimation();
        });
        
        // Trigger once on load
        setTimeout(handleScrollAnimation, 1000);

        // --- 4. Interactive Flavor Picker ---
        const flavorData = {
            original: {
                title: "The Original",
                desc: "The perfect balance of 23 flavors for those who respect the classics but live on the edge.",
                img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                filter: "none"
            },
            cherry: {
                title: "Midnight Cherry",
                desc: "A darker, bolder twist. Deep black cherry notes mixed with our classic spicy bite.",
                img: "https://images.unsplash.com/photo-1556881286-fc6915169721?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                filter: "hue-rotate(280deg)"
            },
            vanilla: {
                title: "Vanilla Drift",
                desc: "Smooth Madagascar vanilla riding perfectly over the original spicy kick for a chill vibe.",
                img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
                filter: "sepia(0.8) hue-rotate(10deg)"
            }
        };

        const flavorBtns = document.querySelectorAll('.flavor-btn');
        const flavorTitle = document.getElementById('flavor-title');
        const flavorDesc = document.getElementById('flavor-desc');
        const flavorImg = document.getElementById('flavor-image');

        flavorBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                flavorBtns.forEach(b => b.classList.remove('active'));
                // Add to clicked
                btn.classList.add('active');
                
                // Update Content with fade effect
                const flavor = btn.getAttribute('data-flavor');
                flavorImg.style.opacity = 0;
                
                setTimeout(() => {
                    flavorTitle.textContent = flavorData[flavor].title;
                    flavorDesc.textContent = flavorData[flavor].desc;
                    flavorImg.src = flavorData[flavor].img;
                    flavorImg.style.filter = `drop-shadow(0 20px 30px rgba(0,0,0,0.5)) ${flavorData[flavor].filter}`;
                    flavorImg.style.opacity = 1;
                }, 300);
            });
        });

        // --- 5. Hero Fizz Effect (Dynamic Bubbles) ---
        function createBubbles() {
            const container = document.getElementById('fizz-bg');
            const bubbleCount = 40;

            for (let i = 0; i < bubbleCount; i++) {
                const bubble = document.createElement('div');
                
                // Randomize bubble properties
                const size = Math.random() * 15 + 5; // 5px to 20px
                const left = Math.random() * 100; // 0% to 100%
                const duration = Math.random() * 5 + 3; // 3s to 8s
                const delay = Math.random() * 5; // 0s to 5s

                bubble.style.position = 'absolute';
                bubble.style.bottom = '-20px';
                bubble.style.left = `${left}%`;
                bubble.style.width = `${size}px`;
                bubble.style.height = `${size}px`;
                bubble.style.background = 'rgba(155, 0, 20, 0.15)';
                bubble.style.borderRadius = '50%';
                bubble.style.animation = `floatUp ${duration}s ease-in infinite ${delay}s`;

                container.appendChild(bubble);
            }
            
            // Add keyframes dynamically
            const style = document.createElement('style');
            style.innerHTML = `
                @keyframes floatUp {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        createBubbles();