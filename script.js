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
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typingText && !prefersReducedMotion) {
        const phrases = [
            "Honours Accounting Student",
            "Microsoft Excel Expert",
            "Future Financial Analyst",
            "Open to Internships"
        ];
        let phraseIndex = 0;
        let characterIndex = phrases[0].length;
        let isDeleting = true;
        const roleBadge = typingText.closest(".hero-role");

        function animateTyping() {
            if (document.hidden) {
                window.setTimeout(animateTyping, 500);
                return;
            }

            const phrase = phrases[phraseIndex];

            if (isDeleting) {
                if (roleBadge) roleBadge.classList.add("is-erasing");
                characterIndex -= 1;
                typingText.textContent = phrase.slice(0, characterIndex);

                if (characterIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    if (roleBadge) roleBadge.classList.remove("is-erasing");
                    window.setTimeout(animateTyping, 240);
                    return;
                }

                window.setTimeout(animateTyping, 28);
                return;
            }

            const nextPhrase = phrases[phraseIndex];
            if (roleBadge) roleBadge.classList.add("is-typing");
            characterIndex += 1;
            typingText.textContent = nextPhrase.slice(0, characterIndex);

            if (characterIndex === nextPhrase.length) {
                isDeleting = true;
                if (roleBadge) roleBadge.classList.remove("is-typing");
                window.setTimeout(animateTyping, 2100);
                return;
            }

            const typedCharacter = nextPhrase[characterIndex - 1];
            const typingDelay = typedCharacter === " " ? 105 : 54;
            window.setTimeout(animateTyping, typingDelay);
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

        const setMenuOpen = (isOpen) => {
            navbar.classList.toggle("active", isOpen);
            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-xmark", isOpen);
            }
        };

        menuToggle.addEventListener("click", () => {
            setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
        });

        // Close menu after clicking a navigation link
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                setMenuOpen(false);
            });
        });

        document.addEventListener("click", event => {
            if (!navbar.contains(event.target) && !menuToggle.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                menuToggle.focus();
            }
        });

        window.matchMedia("(min-width: 1001px)").addEventListener("change", event => {
            if (event.matches) setMenuOpen(false);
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

        const headerHeight = header?.getBoundingClientRect().height || 0;
        const sectionScrollOffset = sections[0]
            ? Number.parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0
            : 0;
        const activationLine = Math.max(
            headerHeight + sectionScrollOffset,
            window.innerHeight * 0.45
        );
        let current = sections[0]?.id || "";

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= activationLine) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            const isCurrent = link.hash === `#${current}`;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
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

    // ========================================
    // CONTACT FORM SUCCESS MESSAGE
    // ========================================

    const contactForm = document.querySelector('form[action*="formsubmit.co"]');

    if (contactForm) {

        contactForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const btn = contactForm.querySelector("button[type=\"submit\"]");
            const originalBtnHTML = btn.innerHTML;

            // Loading state
            btn.innerHTML = "Sending...";
            btn.disabled = true;
            btn.style.opacity = "0.7";

            try {

                const formData = new FormData(contactForm);

                const response = await fetch("https://formsubmit.co/farhan.vq@gmail.com", {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (response.ok) {

                    // Success
                    contactForm.reset();
                    btn.innerHTML = "Message Sent!";
                    btn.style.background = "#25D366";
                    btn.style.color = "white";

                    const successMsg = document.createElement("p");
                    successMsg.style.color = "#25D366";
                    successMsg.style.marginTop = "12px";
                    successMsg.style.fontWeight = "600";
                    successMsg.style.display = "flex";
                    successMsg.style.alignItems = "center";
                    successMsg.style.gap = "8px";
                    successMsg.innerHTML = '<i class="fa-solid fa-check-circle"></i> Your message has been sent successfully!';
                    contactForm.appendChild(successMsg);

                    setTimeout(() => {
                        btn.innerHTML = originalBtnHTML;
                        btn.style.background = "";
                        btn.style.color = "";
                        btn.disabled = false;
                        btn.style.opacity = "1";
                        successMsg.remove();
                    }, 5000);

                } else {

                    throw new Error("Submission failed");

                }

            } catch (error) {

                // Error
                btn.innerHTML = "Failed to Send";
                btn.style.background = "#ef4444";
                btn.style.color = "white";

                const errorMsg = document.createElement("p");
                errorMsg.style.color = "#ef4444";
                errorMsg.style.marginTop = "12px";
                errorMsg.style.fontWeight = "600";
                errorMsg.style.display = "flex";
                errorMsg.style.alignItems = "center";
                errorMsg.style.gap = "8px";
                errorMsg.innerHTML = '<i class="fa-solid fa-exclamation-circle"></i> Failed to send message. Please try again.';
                contactForm.appendChild(errorMsg);

                setTimeout(() => {
                    btn.innerHTML = originalBtnHTML;
                    btn.style.background = "";
                    btn.style.color = "";
                    btn.disabled = false;
                    btn.style.opacity = "1";
                    errorMsg.remove();
                }, 5000);

            }

        });

    }

});
