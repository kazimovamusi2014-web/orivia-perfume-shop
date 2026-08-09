/* =====================================================
   ORIVA — INTERACTION SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       PRELOADER
    ================================================= */

    const preloader = document.querySelector(".preloader");

    window.addEventListener("load", () => {

        setTimeout(() => {
            preloader.classList.add("hide");
            document.body.classList.add("loaded");
        }, 900);

    });


    /* =================================================
       CUSTOM CURSOR
    ================================================= */

    const cursor = document.querySelector(".cursor");
    const follower = document.querySelector(".cursor-follower");

    if (cursor && follower && window.innerWidth > 900) {

        let mouseX = 0;
        let mouseY = 0;

        let followerX = 0;
        let followerY = 0;

        document.addEventListener("mousemove", (event) => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;

        });

        function animateCursor() {

            followerX +=
                (mouseX - followerX) * 0.12;

            followerY +=
                (mouseY - followerY) * 0.12;

            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;

            requestAnimationFrame(animateCursor);
        }

        animateCursor();

        const interactiveElements =
            document.querySelectorAll(
                "a, button, input, .fragrance-object, .journal-card"
            );

        interactiveElements.forEach(element => {

            element.addEventListener("mouseenter", () => {
                document.body.classList.add("cursor-hover");
            });

            element.addEventListener("mouseleave", () => {
                document.body.classList.remove("cursor-hover");
            });

        });

    }


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuButton =
        document.querySelector(".menu-toggle");

    const mobileMenu =
        document.querySelector(".mobile-menu");

    const mobileLinks =
        document.querySelectorAll(".mobile-menu a");

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            menuButton.classList.toggle("active");

        });

        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                menuButton.classList.remove("active");

            });

        });

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                mobileMenu.classList.remove("active");

                menuButton.classList.remove("active");

            }

        });

    }


    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(
            ".reveal, .reveal-card, .image-reveal"
        );

    const revealObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        revealObserver.unobserve(
                            entry.target
                        );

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


    /* =================================================
       MAGNETIC BUTTONS
    ================================================= */

    if (window.innerWidth > 900) {

        const magneticElements =
            document.querySelectorAll(".magnetic");

        magneticElements.forEach(element => {

            element.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        element.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;

                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;

                    element.style.transform =
                        `translate(${x * .12}px, ${y * .12}px)`;

                }
            );

            element.addEventListener(
                "mouseleave",
                () => {

                    element.style.transform =
                        "translate(0,0)";

                }
            );

        });

    }


    /* =================================================
       HERO PARALLAX
    ================================================= */

    const heroBottle =
        document.querySelector(".hero-bottle");

    if (
        heroBottle &&
        window.innerWidth > 900
    ) {

        window.addEventListener(
            "mousemove",
            (event) => {

                const x =
                    (event.clientX /
                        window.innerWidth - .5);

                const y =
                    (event.clientY /
                        window.innerHeight - .5);

                heroBottle.style.transform =
                    `translate(${x * 12}px, ${y * 12}px)`;

            }
        );

    }


    /* =================================================
       IMAGE PARALLAX ON SCROLL
    ================================================= */

    const parallaxImages =
        document.querySelectorAll(
            ".story-image img, .ingredients-image img, .bottle-image img"
        );

    window.addEventListener(
        "scroll",
        () => {

            const scrollY =
                window.scrollY;

            parallaxImages.forEach(image => {

                const rect =
                    image.getBoundingClientRect();

                const center =
                    rect.top +
                    rect.height / 2;

                const distance =
                    center -
                    window.innerHeight / 2;

                if (
                    Math.abs(distance) <
                    window.innerHeight
                ) {

                    image.style.transform =
                        `translateY(${distance * -0.025}px) scale(1.02)`;

                }

            });

        },
        {
            passive: true
        }
    );


    /* =================================================
       ACTIVE NAV
    ================================================= */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav-menu a"
        );

    window.addEventListener(
        "scroll",
        () => {

            let current = "";

            sections.forEach(section => {

                const sectionTop =
                    section.offsetTop - 250;

                if (
                    window.scrollY >=
                    sectionTop
                ) {

                    current =
                        section.getAttribute("id");

                }

            });

            navLinks.forEach(link => {

                link.style.color =
                    "";

                if (
                    link.getAttribute("href") ===
                    `#${current}`
                ) {

                    link.style.color =
                        "var(--gold)";

                }

            });

        },
        {
            passive: true
        }
    );


    /* =================================================
       PRIVATE CIRCLE FORM
    ================================================= */

    const form =
        document.querySelector(
            ".membership-form"
        );

    const email =
        document.querySelector("#email");

    const formMessage =
        document.querySelector(
            ".form-message"
        );

    const toast =
        document.querySelector(".toast");

    if (form) {

        form.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                const value =
                    email.value.trim();

                if (!value) {

                    formMessage.textContent =
                        "Please enter your email.";

                    return;

                }

                if (!email.checkValidity()) {

                    formMessage.textContent =
                        "Please enter a valid email.";

                    return;

                }

                formMessage.textContent =
                    "Your private access request has been received.";

                email.value = "";

                showToast(
                    "PRIVATE ACCESS REQUESTED"
                );

            }
        );

    }


    /* =================================================
       TOAST
    ================================================= */

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

    }


    /* =================================================
       PRODUCT BUTTONS
    ================================================= */

    const productButtons =
        document.querySelectorAll(
            ".view-product"
        );

    productButtons.forEach(button => {

        button.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                showToast(
                    "FRAGRANCE DETAILS — COMING SOON"
                );

            }
        );

    });


    /* =================================================
       JOURNAL BUTTONS
    ================================================= */

    const journalLinks =
        document.querySelectorAll(
            ".journal-link"
        );

    journalLinks.forEach(link => {

        link.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                showToast(
                    "ORIVA JOURNAL — COMING SOON"
                );

            }
        );

    });


    /* =================================================
       SMOOTH INTERNAL LINKS
    ================================================= */

    const internalLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );

    internalLinks.forEach(link => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) return;

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    });


    /* =================================================
       HERO MOUSE LIGHT
    ================================================= */

    const hero =
        document.querySelector(".oriva-hero");

    if (
        hero &&
        window.innerWidth > 900
    ) {

        hero.addEventListener(
            "mousemove",
            (event) => {

                const x =
                    event.clientX /
                    window.innerWidth *
                    100;

                const y =
                    event.clientY /
                    window.innerHeight *
                    100;

                hero.style.background =
                    `
                    radial-gradient(
                        circle at ${x}% ${y}%,
                        rgba(198,161,91,.09),
                        transparent 30%
                    ),
                    var(--black)
                    `;

            }
        );

    }


    /* =================================================
       REDUCED MOTION
    ================================================= */

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

    if (prefersReducedMotion.matches) {

        document
            .querySelectorAll("*")
            .forEach(element => {

                element.style.animationDuration =
                    "0.01ms";

                element.style.transitionDuration =
                    "0.01ms";

            });

    }

});