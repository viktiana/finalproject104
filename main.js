document.addEventListener("DOMContentLoaded", () => {
    const modals = [...document.querySelectorAll(".modal")];
    const triggers = new Map();

    function closeModal(modal, restoreFocus = true) {
        if (!modal) return;

        modal.hidden = true;
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        modal.removeAttribute("aria-modal");

        if (restoreFocus) triggers.get(modal)?.focus();
    }

    function openModal(modal, trigger) {
        if (!modal) return;

        modals.forEach((otherModal) => {
            if (otherModal !== modal && !otherModal.hidden) closeModal(otherModal, false);
        });

        triggers.set(modal, trigger);
        modal.hidden = false;
        modal.style.display = "block";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-hidden", "false");
        modal.querySelector("input, textarea, button")?.focus();
    }

    modals.forEach((modal) => {
        closeModal(modal, false);

        modal.querySelector(".modal-close")?.addEventListener("click", () => closeModal(modal));
        modal.addEventListener("click", (event) => {
            if (event.target === modal) closeModal(modal);
        });

        modal.querySelectorAll(".submit-btn").forEach((button) => {
            button.addEventListener("click", () => {
                const requiredFields = [...modal.querySelectorAll("input[required], textarea[required]")];
                const invalidField = requiredFields.find((field) => !field.checkValidity());

                if (invalidField) {
                    invalidField.reportValidity();
                    return;
                }

                let status = modal.querySelector("[data-form-status]");
                if (!status) {
                    status = document.createElement("p");
                    status.dataset.formStatus = "";
                    status.setAttribute("role", "status");
                    button.insertAdjacentElement("afterend", status);
                }
                status.textContent = "This demo form is not connected to a server, so your information has not been sent.";
            });
        });
    });

    document.querySelectorAll("[data-modal-open]").forEach((button) => {
        button.addEventListener("click", () => {
            const modal = document.getElementById(button.dataset.modalOpen);
            if (!modal) {
                console.error(`Modal not found: ${button.dataset.modalOpen}`);
                return;
            }
            openModal(modal, button);
        });
    });

    const menuToggle = document.querySelector(".menu-toggle");
    const headerNav = document.getElementById("header-nav");

    function setMenuOpen(isOpen) {
        if (!menuToggle || !headerNav) return;

        headerNav.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    headerNav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
        const isOpen = menuToggle?.getAttribute("aria-expanded") === "true";
        if (isOpen && !headerNav.contains(event.target) && !menuToggle.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    window.matchMedia("(min-width: 1025px)").addEventListener("change", (event) => {
        if (event.matches) setMenuOpen(false);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        const menuWasOpen = menuToggle?.getAttribute("aria-expanded") === "true";
        setMenuOpen(false);
        closeModal(modals.find((modal) => !modal.hidden));
        if (menuWasOpen) menuToggle.focus();
    });

    document.querySelectorAll(".hero-btn2").forEach((button) => {
        button.addEventListener("click", () => {
            document.getElementById("how-its-made")?.scrollIntoView({ behavior: "smooth" });
        });
    });
});