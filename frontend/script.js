
/* =========================================
   SHAKEEL DEVELOPER HUB
   COMPLETE ADVANCED JAVASCRIPT
   FastAPI + MongoDB Connected
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. GLOBAL SETTINGS
    // =====================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =====================================
    // 2. TYPING ANIMATION
    // =====================================

    const typingElement = document.getElementById("typingText");

    const roles = [
        "Python Full Stack Developer",
        "Backend Developer",
        "Frontend Developer",
        "Web Application Developer",
        "Tech Enthusiast"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeAnimation() {

        if (!typingElement) return;

        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent = currentRole.substring(
            0,
            characterIndex
        );

        let speed = deleting ? 35 : 75;

        if (!deleting && characterIndex === currentRole.length) {
            deleting = true;
            speed = 1500;
        }

        if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeAnimation, speed);
    }

    if (typingElement) {
        if (reducedMotion) {
            typingElement.textContent = roles[0];
        } else {
            typeAnimation();
        }
    }


    // =====================================
    // 3. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

        navItems.forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });
    }


    // =====================================
    // 4. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.getElementById("navbar");
    const backToTop = document.getElementById("backToTop");

    function handleScroll() {

        const scrollPosition = window.scrollY;

        if (navbar) {
            navbar.classList.toggle(
                "scrolled",
                scrollPosition > 40
            );
        }

        if (backToTop) {
            backToTop.classList.toggle(
                "show",
                scrollPosition > 450
            );
        }
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "instant" : "smooth"
            });

        });
    }


    // =====================================
    // 5. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 6. 3D PROFILE CARD TILT EFFECT
    // =====================================

    const profileCard = document.getElementById("profileCard");
    const heroVisual = document.querySelector(".hero-visual");

    if (
        profileCard &&
        heroVisual &&
        window.matchMedia("(hover: hover)").matches &&
        !reducedMotion
    ) {

        heroVisual.addEventListener("mousemove", event => {

            const rect = heroVisual.getBoundingClientRect();

            const mouseX = event.clientX - rect.left;
            const mouseY = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = (mouseX - centerX) / 22;
            const rotateX = (centerY - mouseY) / 22;

            profileCard.style.transform = `
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(15px)
            `;

        });

        heroVisual.addEventListener("mouseleave", () => {

            profileCard.style.transform =
                "rotateX(0deg) rotateY(0deg) translateZ(0)";

        });

    }


    // =====================================
    // 7. ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        navItems.forEach(link => {

                            link.classList.remove("active");

                            if (
                                link.getAttribute("href") ===
                                "#" + entry.target.id
                            ) {
                                link.classList.add("active");
                            }

                        });

                    }

                });

            },
            {
                threshold: 0.2,
                rootMargin: "-20% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // =====================================
    // 8. ANIMATED PARTICLE BACKGROUND
    // =====================================

    const canvas = document.getElementById("particles");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];

            let canvasWidth = 0;
            let canvasHeight = 0;

            const particleCount = window.innerWidth < 600 ? 30 : 65;

            const mouse = {
                x: null,
                y: null,
                radius: 110
            };

            function resizeCanvas() {

                const dpr = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvasWidth = window.innerWidth;
                canvasHeight = window.innerHeight;

                canvas.width = canvasWidth * dpr;
                canvas.height = canvasHeight * dpr;

                canvas.style.width = canvasWidth + "px";
                canvas.style.height = canvasHeight + "px";

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                createParticles();
            }

            class Particle {

                constructor() {

                    this.x = Math.random() * canvasWidth;
                    this.y = Math.random() * canvasHeight;

                    this.size = Math.random() * 2 + 0.5;

                    this.speedX = (Math.random() - 0.5) * 0.5;
                    this.speedY = (Math.random() - 0.5) * 0.5;

                    this.opacity = Math.random() * 0.5 + 0.15;
                }

                update() {

                    this.x += this.speedX;
                    this.y += this.speedY;

                    if (this.x > canvasWidth) this.x = 0;
                    if (this.x < 0) this.x = canvasWidth;

                    if (this.y > canvasHeight) this.y = 0;
                    if (this.y < 0) this.y = canvasHeight;

                    if (mouse.x !== null) {

                        const dx = this.x - mouse.x;
                        const dy = this.y - mouse.y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (
                            distance < mouse.radius &&
                            distance > 0
                        ) {

                            const force =
                                (mouse.radius - distance) / mouse.radius;

                            this.x += (dx / distance) * force * 1.5;
                            this.y += (dy / distance) * force * 1.5;
                        }
                    }
                }

                draw() {

                    ctx.beginPath();

                    ctx.arc(
                        this.x,
                        this.y,
                        this.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(151, 123, 255, ${this.opacity})`;

                    ctx.fill();
                }
            }

            function createParticles() {

                particles = [];

                for (let i = 0; i < particleCount; i++) {
                    particles.push(new Particle());
                }
            }

            function connectParticles() {

                for (let a = 0; a < particles.length; a++) {

                    for (let b = a + 1; b < particles.length; b++) {

                        const dx = particles[a].x - particles[b].x;
                        const dy = particles[a].y - particles[b].y;

                        const distance = Math.sqrt(
                            dx * dx + dy * dy
                        );

                        if (distance < 110) {

                            const opacity =
                                0.12 * (1 - distance / 110);

                            ctx.beginPath();

                            ctx.strokeStyle =
                                `rgba(115, 130, 255, ${opacity})`;

                            ctx.lineWidth = 0.7;

                            ctx.moveTo(
                                particles[a].x,
                                particles[a].y
                            );

                            ctx.lineTo(
                                particles[b].x,
                                particles[b].y
                            );

                            ctx.stroke();
                        }
                    }
                }
            }

            function animateParticles() {

                ctx.clearRect(
                    0,
                    0,
                    canvasWidth,
                    canvasHeight
                );

                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });

                connectParticles();
            }

            resizeCanvas();

            window.addEventListener("resize", resizeCanvas);

            window.addEventListener("mousemove", event => {
                mouse.x = event.clientX;
                mouse.y = event.clientY;
            });

            window.addEventListener("mouseout", event => {

                if (!event.relatedTarget) {
                    mouse.x = null;
                    mouse.y = null;
                }

            });

            let particleAnimation = null;

            function startParticles() {

                if (
                    reducedMotion ||
                    document.hidden ||
                    particleAnimation
                ) {
                    return;
                }

                particleAnimation = setInterval(
                    animateParticles,
                    40
                );
            }

            function stopParticles() {

                clearInterval(particleAnimation);

                particleAnimation = null;
            }

            document.addEventListener(
                "visibilitychange",
                () => {

                    if (document.hidden) {
                        stopParticles();
                    } else {
                        startParticles();
                    }

                }
            );

            if (!reducedMotion) {
                startParticles();
            } else {
                animateParticles();
            }
        }
    }


    // =====================================
    // 9. CONTACT FORM - FASTAPI + MONGODB
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", async event => {

            event.preventDefault();

            const name = document
                .getElementById("name")
                ?.value.trim() || "";

            const email = document
                .getElementById("email")
                ?.value.trim() || "";

            const subject = document
                .getElementById("subject")
                ?.value.trim() || "";

            const message = document
                .getElementById("message")
                ?.value.trim() || "";

            // FORM VALIDATION

            if (!name || !email || !subject || !message) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please complete all fields.";
                }

                return;
            }

            if (name.length < 2 || name.length > 80) {

                if (formStatus) {
                    formStatus.textContent =
                        "Name must contain 2 to 80 characters.";
                }

                return;
            }

            if (subject.length < 3 || subject.length > 150) {

                if (formStatus) {
                    formStatus.textContent =
                        "Subject must contain 3 to 150 characters.";
                }

                return;
            }

            if (message.length < 5 || message.length > 3000) {

                if (formStatus) {
                    formStatus.textContent =
                        "Message must contain 5 to 3000 characters.";
                }

                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please enter a valid email address.";
                }

                return;
            }

            // PREPARE DATA

            const formData = {
                name: name,
                email: email,
                subject: subject,
                message: message
            };

            const submitButton = contactForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonHTML = submitButton
                ? submitButton.innerHTML
                : "";

            // LOADING STATE

            if (submitButton) {
                submitButton.disabled = true;

                submitButton.innerHTML =
                    '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            }

            if (formStatus) {
                formStatus.textContent = "Sending your message...";
            }

            // SEND DATA TO FASTAPI

            try {

                const response = await fetch(
                    "http://127.0.0.1:8000/api/contact",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(formData)
                    }
                );

                const result = await response.json();

                if (!response.ok) {

                    let errorMessage = "Unable to send your message.";

                    if (typeof result.detail === "string") {
                        errorMessage = result.detail;
                    } else if (Array.isArray(result.detail)) {
                        errorMessage = result.detail
                            .map(error => error.msg)
                            .join(", ");
                    }

                    throw new Error(errorMessage);
                }

                // SUCCESS

                if (formStatus) {
                    formStatus.textContent =
                        "Success! Your message has been received.";
                }

                contactForm.reset();

                console.log(
                    "Contact message saved successfully:",
                    result
                );

            } catch (error) {

                console.error("Contact form error:", error);

                if (formStatus) {

                    if (error instanceof TypeError) {
                        formStatus.textContent =
                            "Cannot connect to backend. Please check whether the server is running.";
                    } else {
                        formStatus.textContent =
                            error.message ||
                            "Something went wrong. Please try again.";
                    }
                }

            } finally {

                // RESTORE BUTTON

                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonHTML;
                }

            }

        });
    }


    // =====================================
    // 10. DYNAMIC COPYRIGHT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 11. PAGE INITIALIZATION
    // =====================================

    console.log(
        "%c SHAKEEL DEVELOPER HUB ",
        "background:#8256ff;color:white;padding:10px;font-size:16px;font-weight:bold;"
    );

    console.log(
        "Premium Portfolio Initialized Successfully."
    );

    console.log(
        "FastAPI + MongoDB Contact API Ready."
    );

});
