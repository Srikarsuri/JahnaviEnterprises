/* =====================================================
   JAHNAVI ENTERPRISES
   WEBSITE INTERACTIONS
   ===================================================== */


/* =====================================================
   01. MOBILE NAVIGATION
   ===================================================== */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close the mobile menu after selecting a link.

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");

        });

    });

}


/* =====================================================
   02. SCROLL REVEAL ANIMATIONS
   ===================================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    // Fallback for browsers without IntersectionObserver.

    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });

}


/* =====================================================
   03. AUTOMATIC FOOTER YEAR
   ===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================================
   04. CONTACT FORM
   ===================================================== */

/* =====================================================
   04. WHATSAPP ENQUIRY FORM
   ===================================================== */

const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", event => {

        event.preventDefault();

        // Validate all required fields.
        if (!enquiryForm.reportValidity()) {
            return;
        }

        // Collect enquiry details.
        const formData = new FormData(enquiryForm);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const service = String(formData.get("service") || "").trim();
        const message = String(formData.get("message") || "").trim();

        // WhatsApp destination number.
        const whatsappNumber = "919609609020";

        // Prepare the WhatsApp enquiry.
        const whatsappMessage = [
            "Hello Jahnavi Enterprises!",
            "",
            "I would like to discuss a project requirement.",
            "",
            "Name: " + name,
            "Email: " + email,
            "Phone: " + phone,
            "Requirement: " + service,
            "",
            "Project Details:",
            message
        ].join("\n");

        // Open WhatsApp with the enquiry pre-filled.
        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;

    });

}


/* =====================================================
   05. SECTION SCROLL TRANSITIONS
   ===================================================== */

(() => {

    const sectionSelectors = [
        ".intro-strip",
        ".proof-band",
        ".company-foundation",
        ".solutions-section",
        ".commitment-section",
        ".manufacturing-section",
        ".process-section",
        ".industries-section",
        ".research-hse-section",
        ".expertise-section",
        ".why-choose-section",
        ".strength-section",
        ".client-commitment-section",
        ".future-section",
        ".about-section",
        ".certifications-section",
        ".contact-section"
    ];

    const panels = document.querySelectorAll(
        sectionSelectors.join(", ")
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // Add the initial transition class to each section.

    panels.forEach(panel => {
        panel.classList.add("scroll-panel");
    });


    // Respect reduced-motion preferences.

    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        panels.forEach(panel => {
            panel.classList.add("scroll-in");
        });

        return;

    }


    // Reveal each section as it enters the viewport.

    const sectionObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("scroll-in");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -8% 0px"
        }
    );

    panels.forEach(panel => {
        sectionObserver.observe(panel);
    });

})();