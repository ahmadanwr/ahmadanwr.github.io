// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    /* =============== Theme Toggling Logic =============== */
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const htmlEl = document.documentElement;

    // Default theme is 'dark' per user request, but check local storage
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        htmlEl.setAttribute('data-theme', 'light');
        sunIcon.classList.remove('hidden');   // Show sun if theme is light (so user can switch to dark)
        moonIcon.classList.add('hidden');
    } else {
        htmlEl.setAttribute('data-theme', 'dark'); // Force dark if null or 'dark'
        localStorage.setItem('theme', 'dark');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');  // Show moon to indicate can switch to light
    }

    // Toggle logic Event Listener
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');

        if (currentTheme === 'dark') {
            // Switch to Light Mode
            htmlEl.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');

            // Adjust Icons
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        } else {
            // Switch to Dark Mode
            htmlEl.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');

            // Adjust Icons
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    });


    /* =============== Mobile Menu Toggle =============== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Check if active and toggle
            const isActive = navLinks.classList.contains('active');

            if (isActive) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    function openMenu() {
        navLinks.classList.add('active');
        hamburger.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        hamburger.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Close mobile menu when a navigation link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMenu();
            }
        });
    });

    // Close menu when resizing the window past mobile breakpoint
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });


    /* =============== Sticky Navbar Background Transition =============== */
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        // Add minimal shadow/border when scrolled down
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    /* =============== Smooth Anchor Scrolling =============== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Determine offset based on navbar height to avoid overlapping content
                const headerOffset = document.querySelector('.navbar').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* =============== Scroll Animations (Intersection Observer) =============== */
    // Create the observer
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If element is in view
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animation triggered for better performance
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null, // viewport
        rootMargin: '0px 0px -50px 0px', // slightly offset so it triggers when scrolled into view
        threshold: 0.15 // 15% visible
    });

    // Select all elements to animate and observe them
    const animatableElements = document.querySelectorAll('.animate-on-scroll');

    animatableElements.forEach(el => {
        animationObserver.observe(el);
    });

    // Trigger hero section animations immediately if they are in viewport on page load
    setTimeout(() => {
        const heroSection = document.getElementById('hero');
        if (heroSection) {
            heroSection.classList.add('visible');
        }
    }, 100);
});
