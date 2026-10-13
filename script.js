// ========================================
// PORTFOLIO JAVASCRIPT
// Farhan Ahmed
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // ELEMENTS
    // ========================================

    const progressBar = document.getElementById("progress-bar");
    const preloader = document.getElementById("preloader");
    const scrollTopBtn = document.getElementById("scrollTop");
    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");
    const header = document.querySelector("header");

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar a");

    const skillSection = document.querySelector(".skills");
    const skillBars = document.querySelectorAll(".progress-bar");

    const counters = document.querySelectorAll(".counter");
    const typingText = document.getElementById("typing");
    const contactForm = document.querySelector(".contact-form form");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const subject = String(formData.get("subject") || "");
            const body = [
                `Name: ${formData.get("name")}`,
                `Email: ${formData.get("email")}`,
                "",
                String(formData.get("message") || "")
            ].join("\n");
            window.location.href =
                `mailto:farhan.vq@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }

    if (typingText && !prefersReducedMotion) {
        const phrases = [
            "Accounting Student",
            "Microsoft Office Expert",
            "Future Financial Analyst"
        ];
        let phraseIndex = 0;
        let characterIndex = phrases[0].length;
        let isDeleting = true;

        function animateTyping() {
            if (document.hidden) {
                window.setTimeout(animateTyping, 500);
                return;
            }

            const phrase = phrases[phraseIndex];

            if (isDeleting) {
                characterIndex -= 1;
                typingText.textContent = phrase.slice(0, characterIndex);

                if (characterIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    window.setTimeout(animateTyping, 300);
                    return;
                }

                window.setTimeout(animateTyping, 45);
                return;
            }

            const nextPhrase = phrases[phraseIndex];
            characterIndex += 1;
            typingText.textContent = nextPhrase.slice(0, characterIndex);

            if (characterIndex === nextPhrase.length) {
                isDeleting = true;
                window.setTimeout(animateTyping, 1600);
                return;
            }

            window.setTimeout(animateTyping, 80);
        }

        window.setTimeout(animateTyping, 1800);
    }

    // ========================================
    // PRELOADER
    // ========================================

    window.addEventListener("load", () => {
        if (preloader) {
            preloader.style.opacity = "0";

            setTimeout(() => {
                preloader.style.display = "none";
            }, 500);
        }
    });

   
    // ========================================
    // MOBILE MENU
    // ========================================

    if (menuToggle && navbar) {

        const menuIcon = menuToggle.querySelector("i");

        const setMenuIcon = (isOpen) => {
            if (!menuIcon) return;
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        };

        const toggleMenu = () => {
            const isOpen = navbar.classList.toggle("active");
            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
            setMenuIcon(isOpen);
        };

        menuToggle.addEventListener("click", toggleMenu);

        // Close menu after clicking a navigation link
        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                setMenuIcon(false);

            });

        });
    }

    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 80) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    // ========================================
    // SCROLL TO TOP
    // ========================================

    function updateScrollTop() {

        if (!scrollTopBtn) return;

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }
    }

    // ========================================
    // SCROLL PROGRESS BAR
    // ========================================

    function updateProgressBar() {

        if (!progressBar) return;

        const scrollTop =
            document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        if (scrollHeight <= 0) {
            progressBar.style.width = "0%";
            return;
        }

        const progress =
            (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";
    }

    // ========================================
    // ACTIVE NAVBAR
    // ========================================

    function activeNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                current = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + current
            ) {
                link.classList.add("active");
            }

        });
    }

    // ========================================
    // COUNTER ANIMATION
    // ========================================

    let counterStarted = false;

    function startCounter() {

        if (counterStarted) return;

        const statsSection =
            document.querySelector(".stats");

        if (!statsSection || counters.length === 0) {
            return;
        }

        const sectionTop =
            statsSection.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            counterStarted = true;

            counters.forEach(counter => {

                const target =
                    Number(counter.dataset.target);

                if (prefersReducedMotion) {
                    counter.textContent = String(target);
                    return;
                }

                let current = 0;

                function updateCounter() {

                    const increment =
                        Math.max(1, Math.ceil(target / 100));

                    current += increment;

                    if (current >= target) {
                        counter.innerText = target;
                        return;
                    }

                    counter.innerText = current;

                    requestAnimationFrame(updateCounter);
                }

                updateCounter();

            });
        }
    }

    // ========================================
    // SKILLS ANIMATION
    // ========================================

    let skillsAnimated = false;

    function animateSkills() {

        if (skillsAnimated || !skillSection) {
            return;
        }

        const sectionTop =
            skillSection.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            skillsAnimated = true;

            skillBars.forEach(bar => {
                bar.style.width = `${bar.dataset.level}%`;
            });
        }
    }

    // ========================================
    // ALL SCROLL FUNCTIONS
    // ========================================

    function handleScroll() {

        updateHeader();
        updateScrollTop();
        updateProgressBar();
        activeNav();
        startCounter();
        animateSkills();

    }

    window.addEventListener("scroll", handleScroll);

    // ========================================
    // INITIAL LOAD
    // ========================================

    handleScroll();

});