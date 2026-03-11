/* ==================== NAVBAR SCROLL ==================== */
const header = document.querySelector(".header_section");

window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* ==================== ACTIVE NAV LINK ==================== */
const navLinks = document.querySelectorAll(".header_section .nav-link");
const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, { rootMargin: "-50% 0px -50% 0px" });

sections.forEach(function (section) {
    sectionObserver.observe(section);
});


/* ==================== SMOOTH SCROLL ==================== */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = header ? header.offsetHeight : 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset - 10;
            window.scrollTo({ top: top, behavior: "smooth" });

            /* close mobile nav */
            const navCollapse = document.getElementById("navbarSupportedContent");
            if (navCollapse && navCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        }
    });
});


/* ==================== BACK TO TOP ==================== */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ==================== TOAST ==================== */
function showToast(msg) {
    const toast = document.getElementById("toast_box");
    const toastMsg = document.getElementById("toast_msg");
    toastMsg.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () {
        toast.classList.remove("show");
    }, 3500);
}


/* ==================== EMAIL VALIDATION ==================== */
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


/* ==================== SCROLL PROGRESS BAR ==================== */
const progressBar = document.createElement("div");
progressBar.id = "scroll_progress_bar";
progressBar.style.cssText =
    "position:fixed;top:0;left:0;height:3px;width:0%;" +
    "background:linear-gradient(90deg,#2D5A27,#4CAF72);" +
    "z-index:10000;transition:width 0.1s linear;pointer-events:none;";
document.body.prepend(progressBar);

window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPct = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPct + "%";
});


/* ==================== SWIPER — TESTIMONIALS ==================== */
document.addEventListener("DOMContentLoaded", function () {
    if (document.querySelector(".testimonial_swiper")) {
        new Swiper(".testimonial_swiper", {
            loop: true,
            // autoplay: {
            //     delay: 4500,
            //     disableOnInteraction: false
            // },
            speed: 700,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            effect: "fade",
            fadeEffect: { crossFade: true }
        });
    }
});


/* ==================== SERVICE CHECKLIST TOGGLE ==================== */
function toggleChecklist(btn) {
    const card = btn.closest(".service_card");
    const checklist = card.querySelector(".service_checklist");

    /* Close all other open checklists */
    document.querySelectorAll(".service_checklist.open").forEach(function (el) {
        if (el !== checklist) {
            el.classList.remove("open");
            el.previousElementSibling.classList.remove("open");
        }
    });

    btn.classList.toggle("open");
    checklist.classList.toggle("open");
}


/* ==================== GALLERY LIGHTBOX ==================== */
const lightbox = document.getElementById("gallery_lightbox");
const lightboxImg = document.getElementById("lightbox_img");

document.querySelectorAll(".gallery_item").forEach(function (item) {
    item.addEventListener("click", function () {
        const src = item.querySelector("img").src;
        lightboxImg.src = src;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
}

/* Close on ESC key */
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
});


/* ==================== QUOTE FORM SUBMIT ==================== */
function submitQuote() {
    const name    = document.getElementById("quote_name").value.trim();
    const email   = document.getElementById("quote_email").value.trim();
    const message = document.getElementById("quote_message").value.trim();
    const btn     = document.getElementById("quote_submit_btn");

    /* Basic validation */
    if (!name) {
        showToast("Please enter your name.");
        document.getElementById("quote_name").focus();
        return;
    }
    if (!email || !isValidEmail(email)) {
        showToast("Please enter a valid email address.");
        document.getElementById("quote_email").focus();
        return;
    }

    /* Simulate sending */
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner_inline"></span> Sending...';

    setTimeout(function () {
        btn.disabled = false;
        btn.innerHTML = 'Send Request <i class="bi bi-arrow-right"></i>';

        /* Clear form */
        document.getElementById("quote_name").value = "";
        document.getElementById("quote_email").value = "";
        document.getElementById("quote_phone").value = "";
        document.getElementById("quote_service").value = "";
        document.getElementById("quote_message").value = "";

        showToast("Thank you! I'll get back to you within 24 hours.");
    }, 1800);
}


/* ==================== INPUT FOCUS ANIMATION ==================== */
document.querySelectorAll(".form_input").forEach(function (input) {
    input.addEventListener("focus", function () {
        this.closest(".col-12, .col-md-6") && this.closest(".col-12, .col-md-6");
    });
});


/* ==================== SERVICE CARD HOVER RIPPLE ==================== */
document.querySelectorAll(".service_card").forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        this.style.borderColor = "#2D5A27";
    });
    card.addEventListener("mouseleave", function () {
        this.style.borderColor = "#E2EFE0";
    });
});