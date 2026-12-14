
/* =====================================================
   RICXRDEZ SERVICES
   Archivo JavaScript principal
   ===================================================== */


/* 01. CONFIGURACIÓN GENERAL
   ----------------------------------------------------- */

"use strict";

const Ricxrdez = {

    init() {
        this.header();
        this.mobileMenu();
        this.scrollAnimations();
        this.smoothNavigation();
        this.activeNavigation();
        this.currentYear();
        this.closeMenuOnResize();
    }

};


/* 02. ENCABEZADO DINÁMICO
   ----------------------------------------------------- */

Ricxrdez.header = function () {

    const header = document.querySelector(".header");

    if (!header) return;

    const updateHeader = () => {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

};


/* 03. MENÚ PARA DISPOSITIVOS MÓVILES
   ----------------------------------------------------- */

Ricxrdez.mobileMenu = function () {

    const toggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (!toggle || !navigation) return;

    const closeMenu = () => {

        navigation.classList.remove("active");
        toggle.classList.remove("active");

        toggle.setAttribute("aria-expanded", "false");

    };

    toggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        toggle.classList.toggle("active", isOpen);

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

};


/* 04. ANIMACIONES AL DESPLAZARSE
   ----------------------------------------------------- */

Ricxrdez.scrollAnimations = function () {

    const elements = document.querySelectorAll(
        ".animate-on-scroll"
    );

    if (!elements.length) return;

    // Compatibilidad con navegadores sin IntersectionObserver

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;

    }

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    elements.forEach(element => {
        observer.observe(element);
    });

};


/* 05. NAVEGACIÓN SUAVE
   ----------------------------------------------------- */

Ricxrdez.smoothNavigation = function () {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach(link => {

        link.addEventListener("click", event => {

            const targetID = link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",

                block: "start"
            });

        });

    });

};


/* 06. IDENTIFICACIÓN DE LA SECCIÓN ACTIVA
   ----------------------------------------------------- */

Ricxrdez.activeNavigation = function () {

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const links = document.querySelectorAll(
        ".navigation a[href^='#']"
    );

    if (!sections.length || !links.length) return;

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const sectionID = entry.target.id;

                links.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === `#${sectionID}`;

                    link.classList.toggle("active", isActive);

                    if (isActive) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }

                });

            });

        },
        {
            threshold: 0,
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });

};


/* 07. AÑO AUTOMÁTICO DEL COPYRIGHT
   ----------------------------------------------------- */

Ricxrdez.currentYear = function () {

    const yearElements = document.querySelectorAll(
        "[data-current-year]"
    );

    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        element.textContent = currentYear;
    });

};


/* 08. CERRAR MENÚ AL CAMBIAR EL TAMAÑO
   ----------------------------------------------------- */

Ricxrdez.closeMenuOnResize = function () {

    const navigation = document.querySelector(".navigation");
    const toggle = document.querySelector(".menu-toggle");

    if (!navigation || !toggle) return;

    const desktop = window.matchMedia("(min-width: 651px)");

    const resetMenu = event => {

        if (event.matches) {

            navigation.classList.remove("active");
            toggle.classList.remove("active");

            toggle.setAttribute("aria-expanded", "false");

        }

    };

    desktop.addEventListener("change", resetMenu);

};


/* 09. INICIALIZACIÓN
   ----------------------------------------------------- */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        () => Ricxrdez.init(),
        { once: true }
    );

} else {

    Ricxrdez.init();

}
