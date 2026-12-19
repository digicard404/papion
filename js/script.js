
/* =========================================
   PAPION WEBSITE
   HEADER + CONTACT DRAWER SCRIPT
========================================= */


/* -----------------------------------------
   01. SELECT ELEMENTS
----------------------------------------- */

const contactToggle = document.querySelector(
    ".dc-header__toggle"
);

const contactTrigger = document.querySelector(
    ".dc-header__contact-trigger"
);

const contactDrawer = document.querySelector(
    ".dc-contact-drawer"
);

const contactOverlay = document.querySelector(
    ".dc-contact-overlay"
);

const contactClose = document.querySelector(
    ".dc-contact-drawer__close"
);

const contactForm = document.querySelector(
    "#dc-contact-form"
);

const contactMessage = document.querySelector(
    "#dc-contact-message"
);


/* -----------------------------------------
   02. OPEN CONTACT DRAWER
----------------------------------------- */

function openContactDrawer() {

    if (
        !contactDrawer ||
        !contactOverlay
    ) return;

    contactDrawer.classList.add(
        "dc-contact-drawer--active"
    );

    contactOverlay.classList.add(
        "dc-contact-overlay--active"
    );

    document.body.classList.add(
        "dc-contact-is-open"
    );

    contactDrawer.setAttribute(
        "aria-hidden",
        "false"
    );

    if (contactToggle) {

        contactToggle.setAttribute(
            "aria-expanded",
            "true"
        );

    }

    if (contactClose) {
        contactClose.focus();
    }

}


/* -----------------------------------------
   03. CLOSE CONTACT DRAWER
----------------------------------------- */

function closeContactDrawer() {

    if (
        !contactDrawer ||
        !contactOverlay
    ) return;

    contactDrawer.classList.remove(
        "dc-contact-drawer--active"
    );

    contactOverlay.classList.remove(
        "dc-contact-overlay--active"
    );

    document.body.classList.remove(
        "dc-contact-is-open"
    );

    contactDrawer.setAttribute(
        "aria-hidden",
        "true"
    );

    if (contactToggle) {

        contactToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        contactToggle.focus();

    }

}


/* -----------------------------------------
   04. OPEN FROM HAMBURGER
----------------------------------------- */

if (contactToggle) {

    contactToggle.addEventListener(
        "click",
        openContactDrawer
    );

}


/* -----------------------------------------
   05. OPEN FROM DESKTOP CONTACT LINK
----------------------------------------- */

if (contactTrigger) {

    contactTrigger.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            openContactDrawer();

        }
    );

}


/* -----------------------------------------
   06. CLOSE BUTTON
----------------------------------------- */

if (contactClose) {

    contactClose.addEventListener(
        "click",
        closeContactDrawer
    );

}


/* -----------------------------------------
   07. CLOSE BY CLICKING OVERLAY
----------------------------------------- */

if (contactOverlay) {

    contactOverlay.addEventListener(
        "click",
        closeContactDrawer
    );

}


/* -----------------------------------------
   08. CLOSE WITH ESCAPE KEY
----------------------------------------- */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            contactDrawer &&
            contactDrawer.classList.contains(
                "dc-contact-drawer--active"
            )
        ) {

            closeContactDrawer();

        }

    }
);


/* -----------------------------------------
   09. CONTACT FORM VALIDATION
----------------------------------------- */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const selectedMethods = document.querySelectorAll(
                'input[name="contactMethod"]:checked'
            );

            const phoneInput = document.querySelector(
                "#dc-contact-phone"
            );

            if (!phoneInput || !contactMessage) return;

            const phoneNumber = phoneInput.value.replace(
                /[\s\-()]/g,
                ""
            );


            // Check Contact Method

            if (selectedMethods.length === 0) {

                contactMessage.textContent =
                    "لطفاً روش ارتباطی خود را انتخاب کنید.";

                return;

            }


            // Check Phone Number

            if (phoneNumber.length < 8) {

                contactMessage.textContent =
                    "لطفاً شماره تلفن معتبر وارد کنید.";

                phoneInput.focus();

                return;

            }


            // Frontend Demo Feedback

            contactMessage.textContent =
                "فرم از نظر اولیه بررسی شد. برای ارسال و ذخیره اطلاعات، باید بک‌اند متصل شود.";

        }
    );

}


/* =========================================
   END HEADER + CONTACT DRAWER
========================================= */


/* =========================================
   PAPION INVITATION CAROUSEL
   INFINITE LOOP VERSION
========================================= */


/* -----------------------------------------
   01. SELECT ELEMENTS
----------------------------------------- */

const carousel = document.querySelector(
    ".papion-carousel"
);

const carouselTrack = document.querySelector(
    ".papion-carousel__track"
);

const carouselNext = document.querySelector(
    ".papion-carousel__arrow--next"
);

const carouselPrev = document.querySelector(
    ".papion-carousel__arrow--prev"
);


/* -----------------------------------------
   02. CAROUSEL SETTINGS
----------------------------------------- */

let currentSlide = 0;

let autoPlayInterval = null;

let resizeTimer = null;

let isTransitioning = false;

const autoPlayDelay = 3000;

let originalCards = [];


/* -----------------------------------------
   03. VISIBLE CARDS
----------------------------------------- */

function getVisibleCards() {

    return window.innerWidth <= 600 ? 1 : 3;

}


/* -----------------------------------------
   04. INITIALIZE INFINITE LOOP
----------------------------------------- */

function initializeCarousel() {

    // Remove Previous Clones

    carouselTrack.querySelectorAll(
        ".papion-carousel__card--clone"
    ).forEach(card => card.remove());


    // Get Original Cards

    originalCards = Array.from(
        carouselTrack.querySelectorAll(
            ".papion-carousel__card:not(.papion-carousel__card--clone)"
        )
    );


    if (
        originalCards.length === 0 ||
        originalCards.length <= getVisibleCards()
    ) {
        return;
    }


    // Clone First Cards

    const visibleCards = getVisibleCards();

    const firstClones = originalCards
        .slice(0, visibleCards)
        .map(card => {

            const clone = card.cloneNode(true);

            clone.classList.add(
                "papion-carousel__card--clone"
            );

            clone.setAttribute(
                "aria-hidden",
                "true"
            );

            return clone;

        });


    // Clone Last Cards

    const lastClones = originalCards
        .slice(-visibleCards)
        .map(card => {

            const clone = card.cloneNode(true);

            clone.classList.add(
                "papion-carousel__card--clone"
            );

            clone.setAttribute(
                "aria-hidden",
                "true"
            );

            return clone;

        });


    // Add Clones To Track

    firstClones.forEach(card => {

        carouselTrack.appendChild(card);

    });


    lastClones.reverse().forEach(card => {

        carouselTrack.insertBefore(
            card,
            carouselTrack.firstChild
        );

    });


    // Reset Position

    currentSlide = 0;

    isTransitioning = false;

    setPosition(false);

}


/* -----------------------------------------
   05. SET CAROUSEL POSITION
----------------------------------------- */

function setPosition(animate = true) {

    const allCards = carouselTrack.querySelectorAll(
        ".papion-carousel__card"
    );

    if (!allCards.length) return;


    const cardGap = parseFloat(
        getComputedStyle(carouselTrack).gap
    ) || 0;

    const cardWidth = allCards[0].getBoundingClientRect().width;

    const moveDistance = cardWidth + cardGap;

    const position = (
        currentSlide + getVisibleCards()
    ) * moveDistance;


    // Set Transition

    carouselTrack.style.transition = animate
        ? "transform 0.6s ease"
        : "none";


    // Move Track

    carouselTrack.style.transform =
        `translateX(-${position}px)`;

}


/* -----------------------------------------
   06. NEXT SLIDE
----------------------------------------- */

function nextSlide() {

    if (isTransitioning) return;

    isTransitioning = true;

    currentSlide++;

    setPosition(true);

}


/* -----------------------------------------
   07. PREVIOUS SLIDE
----------------------------------------- */

function previousSlide() {

    if (isTransitioning) return;

    isTransitioning = true;

    currentSlide--;

    setPosition(true);

}


/* -----------------------------------------
   08. TRANSITION END
----------------------------------------- */

if (carouselTrack) {

    carouselTrack.addEventListener(
        "transitionend",
        function (event) {

            if (event.propertyName !== "transform") {
                return;
            }

            const totalCards = originalCards.length;


            // Move From Last Clone To First Original

            if (currentSlide >= totalCards) {

                currentSlide = 0;

                setPosition(false);

            }


            // Move From First Original To Last Original

            if (currentSlide < 0) {

                currentSlide = totalCards - 1;

                setPosition(false);

            }


            isTransitioning = false;

        }
    );

}


/* -----------------------------------------
   09. MANUAL CONTROLS
----------------------------------------- */

if (carouselNext) {

    carouselNext.addEventListener(
        "click",
        function () {

            nextSlide();

            restartAutoPlay();

        }
    );

}


if (carouselPrev) {

    carouselPrev.addEventListener(
        "click",
        function () {

            previousSlide();

            restartAutoPlay();

        }
    );

}


/* -----------------------------------------
   10. START AUTO PLAY
----------------------------------------- */

function startAutoPlay() {

    stopAutoPlay();

    if (
        document.hidden ||
        !carousel ||
        originalCards.length <= getVisibleCards()
    ) {
        return;
    }

    autoPlayInterval = setInterval(
        nextSlide,
        autoPlayDelay
    );

}


/* -----------------------------------------
   11. STOP AUTO PLAY
----------------------------------------- */

function stopAutoPlay() {

    if (autoPlayInterval !== null) {

        clearInterval(autoPlayInterval);

        autoPlayInterval = null;

    }

}


/* -----------------------------------------
   12. RESTART AUTO PLAY
----------------------------------------- */

function restartAutoPlay() {

    stopAutoPlay();

    startAutoPlay();

}


/* -----------------------------------------
   13. PAUSE ON MOUSE HOVER
----------------------------------------- */

if (carousel) {

    carousel.addEventListener(
        "mouseenter",
        stopAutoPlay
    );


    carousel.addEventListener(
        "mouseleave",
        startAutoPlay
    );

}


/* -----------------------------------------
   14. PAUSE WHEN TAB IS HIDDEN
----------------------------------------- */

document.addEventListener(
    "visibilitychange",
    function () {

        if (document.hidden) {

            stopAutoPlay();

        } else {

            startAutoPlay();

        }

    }
);


/* -----------------------------------------
   15. WINDOW RESIZE
----------------------------------------- */

window.addEventListener(
    "resize",
    function () {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(
            function () {

                stopAutoPlay();

                carouselTrack.style.transition = "none";

                initializeCarousel();

                startAutoPlay();

            },
            200
        );

    }
);


/* -----------------------------------------
   16. INITIALIZE CAROUSEL
----------------------------------------- */

if (
    carousel &&
    carouselTrack &&
    carouselNext &&
    carouselPrev
) {

    initializeCarousel();

    startAutoPlay();

}


/* =========================================
   END PAPION INVITATION CAROUSEL
========================================= */

/* =========================================
   PAPION CUSTOM ORDER BUTTON
========================================= */

const customOrderButton = document.querySelector(
    "#papion-custom-order"
);

if (customOrderButton) {

    customOrderButton.addEventListener(
        "click",
        function () {

            openContactDrawer();

        }
    );

}


/* =========================================
   PAPION FAQ ACCORDION
========================================= */

const faqItems = document.querySelectorAll(
    ".papion-faq__item"
);

faqItems.forEach(item => {

    const question = item.querySelector(
        ".papion-faq__question"
    );

    question.addEventListener(
        "click",
        function () {

            const isCurrentlyOpen =
                item.classList.contains("is-active");


            // Close All FAQ Items

            faqItems.forEach(faqItem => {

                faqItem.classList.remove("is-active");

                const faqButton = faqItem.querySelector(
                    ".papion-faq__question"
                );

                faqButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });


            // Open Clicked Item

            if (!isCurrentlyOpen) {

                item.classList.add("is-active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        }
    );

});


/* =========================================
   END PAPION FAQ ACCORDION
========================================= */

// About Contact Button

const aboutContactButton = document.querySelector("#papion-about-contact");

if (aboutContactButton) {
    aboutContactButton.addEventListener("click", function (event) {
        event.preventDefault();

        if (typeof openContactDrawer === "function") {
            openContactDrawer();
        }
    });
}

/* =========================================
   SMART STICKY HEADER
========================================= */

const header = document.querySelector(".dc-header");

let lastScrollY = window.scrollY;

window.addEventListener("scroll", function () {

    const currentScrollY = window.scrollY;

    // در ابتدای صفحه، منو همیشه نمایش داده شود
    if (currentScrollY <= 80) {
        header.classList.remove("dc-header--hidden");
    }

    // اسکرول به پایین
    else if (currentScrollY > lastScrollY) {
        header.classList.add("dc-header--hidden");
    }

    // اسکرول به بالا
    else if (currentScrollY < lastScrollY) {
        header.classList.remove("dc-header--hidden");
    }

    lastScrollY = currentScrollY;

}, { passive: true });