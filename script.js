
/* =========================================================
   FANTASTIC — Fantastic Effort Trading LLC
   Website interactions
   ========================================================= */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "96890646418";

  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const inquiryForm = document.getElementById("inquiryForm");
  const formNote = document.getElementById("formNote");
  const currentYear = document.getElementById("currentYear");

  /* CURRENT YEAR */

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  /* NAVBAR SCROLL EFFECT */

  function updateNavbar() {
    if (!navbar) return;

    navbar.classList.toggle(
      "scrolled",
      window.scrollY > 24
    );
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  /* MOBILE NAVIGATION */

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

    navLinks.classList.remove("is-open");

    document.body.classList.remove("menu-open");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

      const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isExpanded)
      );

      menuToggle.setAttribute(
        "aria-label",
        isExpanded
          ? "Open navigation menu"
          : "Close navigation menu"
      );

      navLinks.classList.toggle(
        "is-open",
        !isExpanded
      );

      document.body.classList.toggle(
        "menu-open",
        !isExpanded
      );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

    window.addEventListener("resize", function () {

      if (window.innerWidth > 820) {
        closeMenu();
      }

    });

  }

  /* SCROLL REVEAL ANIMATIONS */

  const revealElements =
    document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(function (element) {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("visible");

    });

  }

  /* WHATSAPP INQUIRY FORM */

  if (inquiryForm) {

    inquiryForm.addEventListener("submit", function (event) {

      event.preventDefault();

      if (!inquiryForm.reportValidity()) {
        return;
      }

      const formData = new FormData(inquiryForm);

      const fields = [

        ["Name", formData.get("fullName")],

        ["Company", formData.get("company")],

        ["Email", formData.get("email")],

        ["Phone", formData.get("phone")],

        ["Product Category", formData.get("category")],

        ["Requirement Details", formData.get("message")]

      ];

      const message = [

        "Hello Fantastic Effort Trading LLC,",

        "I would like to submit an industrial supply inquiry.",

        "",

        ...fields.map(function (field) {

          const value = String(
            field[1] || ""
          ).trim();

          return value
            ? field[0] + ": " + value
            : "";

        }).filter(Boolean),

        "",

        "Please let me know the next steps. Thank you."

      ].join("\n");

      const whatsappUrl =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      const openedWindow = window.open(
        whatsappUrl,
        "_blank",
        "noopener,noreferrer"
      );

      if (!openedWindow) {

        formNote.textContent =
          "Your inquiry is ready. Open WhatsApp using this link: " +
          whatsappUrl;

        formNote.classList.remove("is-error");

        formNote.classList.add("is-success");

        return;

      }

      formNote.textContent =
        "Your WhatsApp message is ready. Review the details and press Send in WhatsApp to submit your inquiry.";

      formNote.classList.remove("is-error");

      formNote.classList.add("is-success");

    });

  }

})();
