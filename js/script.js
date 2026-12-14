/* =====================================================
   ZIGGS WEBSITE JAVASCRIPT
   Center-focus collection carousel + existing interactions
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    /* 1. SCROLL REVEAL ANIMATION */
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("show"));
    }

    /* 2. CENTER-FOCUS COLLECTION CAROUSELS */
    document.querySelectorAll("[data-focus-carousel]").forEach((carousel) => {
        const cards = Array.from(carousel.querySelectorAll(".focus-card"));
        const previousButton = carousel.querySelector(".focus-prev");
        const nextButton = carousel.querySelector(".focus-next");
        const counter = carousel.querySelector(".focus-counter");
        const progress = carousel.querySelector(".focus-progress span");
        const stage = carousel.querySelector(".focus-carousel-stage");
        if (!cards.length || !previousButton || !nextButton || !stage) return;

        let activeIndex = 0;
        let autoplayId = null;
        let touchStartX = 0;
        const total = cards.length;
        const pad = (number) => String(number).padStart(2, "0");

        function render() {
            cards.forEach((card, index) => {
                card.classList.remove("is-active", "is-prev", "is-next", "is-far");
                const offset = (index - activeIndex + total) % total;
                if (offset === 0) {
                    card.classList.add("is-active");
                    card.setAttribute("aria-hidden", "false");
                } else if (offset === 1) {
                    card.classList.add("is-next");
                    card.setAttribute("aria-hidden", "true");
                } else if (offset === total - 1) {
                    card.classList.add("is-prev");
                    card.setAttribute("aria-hidden", "true");
                } else {
                    card.classList.add("is-far");
                    card.setAttribute("aria-hidden", "true");
                }
            });
            if (counter) counter.textContent = `${pad(activeIndex + 1)} / ${pad(total)}`;
            if (progress) progress.style.width = `${((activeIndex + 1) / total) * 100}%`;
        }

        function goTo(index) {
            activeIndex = (index + total) % total;
            render();
        }
        const next = () => goTo(activeIndex + 1);
        const previous = () => goTo(activeIndex - 1);

        function stopAutoplay() {
            if (autoplayId) window.clearInterval(autoplayId);
            autoplayId = null;
        }
        function startAutoplay() {
            stopAutoplay();
            autoplayId = window.setInterval(next, 3000);
        }

        nextButton.addEventListener("click", () => { next(); startAutoplay(); });
        previousButton.addEventListener("click", () => { previous(); startAutoplay(); });
        carousel.addEventListener("keydown", (event) => {
            if (event.key === "ArrowRight") { next(); startAutoplay(); }
            if (event.key === "ArrowLeft") { previous(); startAutoplay(); }
        });
        stage.addEventListener("touchstart", (event) => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });
        stage.addEventListener("touchend", (event) => {
            const delta = event.changedTouches[0].screenX - touchStartX;
            if (Math.abs(delta) > 45) delta < 0 ? next() : previous();
            startAutoplay();
        }, { passive: true });

        render();
        startAutoplay();
    });

    /* 3. ZIGGS STYLE ASSISTANT */
    const assistantToggle = document.getElementById("assistantToggle");
    const assistantChat = document.getElementById("assistantChat");
    const assistantClose = document.getElementById("assistantClose");

    function openAssistant() {
        if (!assistantChat || !assistantToggle) return;
        assistantChat.classList.add("active");
        assistantChat.setAttribute("aria-hidden", "false");
        assistantToggle.setAttribute("aria-expanded", "true");
        assistantToggle.innerHTML = "×";
    }
    function closeAssistant() {
        if (!assistantChat || !assistantToggle) return;
        assistantChat.classList.remove("active");
        assistantChat.setAttribute("aria-hidden", "true");
        assistantToggle.setAttribute("aria-expanded", "false");
        assistantToggle.innerHTML = "✦";
    }
    if (assistantToggle) {
        assistantToggle.addEventListener("click", () => {
            assistantChat?.classList.contains("active") ? closeAssistant() : openAssistant();
        });
    }
    if (assistantClose) assistantClose.addEventListener("click", closeAssistant);

    /* 4. CLOSE ASSISTANT WHEN CLICKING OUTSIDE */
    document.addEventListener("click", (event) => {
        const assistant = document.querySelector(".ziggs-assistant");
        if (assistant && !assistant.contains(event.target) && assistantChat?.classList.contains("active")) {
            closeAssistant();
        }
    });

    /* 5. ESCAPE KEY CLOSES ASSISTANT */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeAssistant();
    });

    /* 6. NEWSLETTER DEMO */
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterMessage = document.getElementById("newsletterMessage");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }
            if (newsletterMessage) {
                newsletterMessage.textContent = "Thank you for your interest in ZIGGS. Newsletter sign-up will be available soon.";
            }
            newsletterForm.reset();
        });
    }

    /* 7. RESPONSIVE NAVIGATION + SERVICES DROPDOWN */
    const primaryNavigation = document.getElementById("primaryNavigation");
    const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    const servicesDropdown = document.querySelector(".nav-dropdown");
    const servicesToggle = document.querySelector(".nav-dropdown-toggle");

    if (mobileMenuToggle && primaryNavigation) {
        mobileMenuToggle.addEventListener("click", () => {
            const isOpen = primaryNavigation.classList.toggle("is-open");
            mobileMenuToggle.classList.toggle("is-open", isOpen);
            mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
            mobileMenuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        });
    }
    if (servicesToggle && servicesDropdown) {
        servicesToggle.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = servicesDropdown.classList.toggle("is-open");
            servicesToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }
    document.addEventListener("click", (event) => {
        if (servicesDropdown && !servicesDropdown.contains(event.target)) {
            servicesDropdown.classList.remove("is-open");
            servicesToggle?.setAttribute("aria-expanded", "false");
        }
        if (primaryNavigation && mobileMenuToggle && !primaryNavigation.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
            primaryNavigation.classList.remove("is-open");
            mobileMenuToggle.classList.remove("is-open");
            mobileMenuToggle.setAttribute("aria-expanded", "false");
            mobileMenuToggle.setAttribute("aria-label", "Open navigation");
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            servicesDropdown?.classList.remove("is-open");
            servicesToggle?.setAttribute("aria-expanded", "false");
            primaryNavigation?.classList.remove("is-open");
            mobileMenuToggle?.classList.remove("is-open");
            mobileMenuToggle?.setAttribute("aria-expanded", "false");
            mobileMenuToggle?.setAttribute("aria-label", "Open navigation");
        }
    });
    // Close the mobile menu after a destination is selected.
    primaryNavigation?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            primaryNavigation.classList.remove("is-open");
            mobileMenuToggle?.classList.remove("is-open");
            mobileMenuToggle?.setAttribute("aria-expanded", "false");
            mobileMenuToggle?.setAttribute("aria-label", "Open navigation");
            servicesDropdown?.classList.remove("is-open");
            servicesToggle?.setAttribute("aria-expanded", "false");
        });
    });
    // Highlight the current page in the navigation.
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a.nav-link").forEach((link) => {
        const targetPath = new URL(link.href, window.location.href).pathname.split("/").pop();
        if (targetPath === currentPath) {
            link.classList.add("is-current");
            link.setAttribute("aria-current", "page");
        }
    });
    const currentServiceLink = document.querySelector(".dropdown-menu a[aria-current='page']");
    if (currentServiceLink) servicesDropdown?.classList.add("has-current");

});
