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
    const themeToggle = document.querySelector(".theme-toggle");
    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");
    const header = document.querySelector("header");

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar a");

    const skillSection = document.querySelector(".skills");
    const skillBars = document.querySelectorAll(".progress-bar");

    const counters = document.querySelectorAll(".counter");

    // ========================================
    // TYPING ANIMATION
    // ========================================

    if (
        document.querySelector("#typing") &&
        typeof Typed !== "undefined"
    ) {
        new Typed("#typing", {
            strings: [
                "Accounting Student",
                "Microsoft Office Expert",
                "Future Financial Analyst"
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1500,
            loop: true
        });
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

        menuToggle.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleMenu();
            }
        });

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

                if (bar.classList.contains("excel")) {
                    bar.style.width = "95%";
                }

                if (bar.classList.contains("word")) {
                    bar.style.width = "90%";
                }

                if (bar.classList.contains("ppt")) {
                    bar.style.width = "90%";
                }

                if (bar.classList.contains("html")) {
                    bar.style.width = "85%";
                }

                if (bar.classList.contains("css")) {
                    bar.style.width = "80%";
                }

                if (bar.classList.contains("js")) {
                    bar.style.width = "70%";
                }

            });
        }
    }

    // ========================================
    // CONTACT FORM VALIDATION
    // ========================================

    const contactForm = document.querySelector(".contact-form form");

    if (contactForm) {

        const nameField = contactForm.querySelector('input[type="text"]');
        const emailField = contactForm.querySelector('input[type="email"]');
        const messageField = contactForm.querySelector("textarea");

        let successBox = contactForm.querySelector(".form-success");

        if (!successBox) {
            successBox = document.createElement("div");
            successBox.className = "form-success";
            successBox.textContent = "Thanks — your message has been noted. I'll reply soon.";
            contactForm.appendChild(successBox);
        }

        contactForm.addEventListener("submit", (e) => {

            e.preventDefault();
            let valid = true;

            [nameField, emailField, messageField].forEach(field => {
                if (field) field.classList.remove("error");
            });

            if (!nameField || nameField.value.trim().length < 2) {
                if (nameField) nameField.classList.add("error");
                valid = false;
            }

            if (!emailField || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
                if (emailField) emailField.classList.add("error");
                valid = false;
            }

            if (!messageField || messageField.value.trim().length < 5) {
                if (messageField) messageField.classList.add("error");
                valid = false;
            }

            if (valid) {
                contactForm.reset();
                successBox.classList.add("show");
                setTimeout(() => successBox.classList.remove("show"), 4000);
            }
        });

        [nameField, emailField, messageField].forEach(field => {
            if (!field) return;
            field.addEventListener("input", () => field.classList.remove("error"));
        });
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