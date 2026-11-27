// ===== 1. Mobile Navigation Toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== Navbar Transparent on Scroll =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ===== 2. 26 TDP Projects Data & Filtering =====
const projectsData = [
    // 10 PNT & Resilient Navigation
    { title: "RF Front-End for Multi-GNSS", category: "pnt" },
    { title: "Trapped-Ion Optical Atomic Clock", category: "pnt" },
    { title: "Blind-School Navigation", category: "pnt" },
    { title: "5G-GNSS Drone Positioning", category: "pnt" },
    { title: "Quantum-Based Underwater PNT", category: "pnt" },
    { title: "Inch-Level Digital Bharat Positioning", category: "pnt" },
    { title: "Multi-UAV Indoor RF Mapping", category: "pnt" },
    { title: "NavIC Reflectometry for Agriculture", category: "pnt" },
    { title: "NavIC Air-Quality Surveillance", category: "pnt" },
    { title: "NavIC Open-Hardware Drone", category: "pnt" },

    // 8 Advanced Sensing & Geo-Intelligence
    { title: "Hyperspectral Remote-Sensing Camera", category: "sensing" },
    { title: "Small-Object Aerial Detection & Tracking", category: "sensing" },
    { title: "Indigenous FBG Interrogator", category: "sensing" },
    { title: "Microwave Spintronics Radar", category: "sensing" },
    { title: "LLM GeoMapper", category: "sensing" },
    { title: "Agricultural Water SDSS", category: "sensing" },
    { title: "Targeted Spraying for Precision Agriculture", category: "sensing" },
    { title: "UAV-LiDAR Topographic Mapping", category: "sensing" },

    // 5 Autonomous & GPS-Denied Systems
    { title: "AI-Augmented Underwater Vehicle", category: "autonomous" },
    { title: "Autonomous Underwater Navigation & Mapping", category: "autonomous" },
    { title: "Federated Underwater LiDAR Classification", category: "autonomous" },
    { title: "ROS-Based AUV Mapping", category: "autonomous" },
    { title: "Coral-Reef Monitoring ROV", category: "autonomous" },

    // 3 Societal & Connected Applications
    { title: "Livestock & Goods Tracking", category: "societal" },
    { title: "Real-Time Public Transport Monitoring", category: "societal" },
    { title: "AR Platform for Tirumala Darshan", category: "societal" }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "pnt";

function renderProjects() {
    const filtered = projectsData.filter(
        (project) => project.category === activeCategory
    );

    projectsGrid.innerHTML = filtered
        .map(
            (project, index) => `
        <div class="project-card">
          <span class="project-badge">Project ${String(index + 1).padStart(2, "0")}</span>
          <h4>${project.title}</h4>
        </div>
      `
        )
        .join("");
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        renderProjects();
    });
});

renderProjects();

// ===== 3. TIH Facilities Tab Switcher =====
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        tabPanels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

// ===== 4. Copy Email to Clipboard + Toast =====
const toast = document.getElementById("toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

document.querySelectorAll(".copy-email").forEach((btn) => {
    btn.addEventListener("click", () => {
        const email = btn.dataset.email;
        navigator.clipboard.writeText(email).then(() => {
            showToast(`Copied: ${email}`);
        });
    });
});

// ===== 5. Collaboration Inquiry Modal =====
const modal = document.getElementById("inquiryModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const inquiryForm = document.getElementById("inquiryForm");

openModalBtn.addEventListener("click", () => modal.classList.add("show"));
closeModalBtn.addEventListener("click", () => modal.classList.remove("show"));

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
});

inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    modal.classList.remove("show");
    inquiryForm.reset();
    showToast("Thank you! Your partnership inquiry has been submitted.");
});

// ===== 6. Interactive Photo Gallery Lightbox =====
const galleryCards = document.querySelectorAll(".gallery-card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const card = galleryCards[currentIndex];
    const img = card.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.classList.add("show");
}

galleryCards.forEach((card, index) => {
    card.addEventListener("click", () => openLightbox(index));
});

lightboxClose.addEventListener("click", () => lightbox.classList.remove("show"));

lightboxPrev.addEventListener("click", () => {
    openLightbox((currentIndex - 1 + galleryCards.length) % galleryCards.length);
});

lightboxNext.addEventListener("click", () => {
    openLightbox((currentIndex + 1) % galleryCards.length);
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("show");
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;
    if (e.key === "Escape") lightbox.classList.remove("show");
    if (e.key === "ArrowLeft") lightboxPrev.click();
    if (e.key === "ArrowRight") lightboxNext.click();
});
// ===== 7. Stats Number Count-Up Animation =====
const statsBanner = document.querySelector(".stats-banner");
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateNumbers() {
    statNumbers.forEach((el) => {
        const text = el.textContent.trim();
        const match = text.match(/^([^\d]*)(\d+)(.*)$/);
        if (!match) return;

        const prefix = match[1];
        const target = parseInt(match[2], 10);
        const suffix = match[3];
        const duration = 3200; // 3.2 seconds (slow & smooth)
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth ease-out effect
            const eased = 1 - Math.pow(1 - progress, 2);
            const currentVal = Math.floor(eased * target);

            el.textContent = `${prefix}${currentVal}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = text;
            }
        }

        requestAnimationFrame(update);
    });
}

if (statsBanner) {
    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateNumbers();
                observer.disconnect();
            }
        },
        { threshold: 0.4 }
    );

    observer.observe(statsBanner);
}
// ===== 8. Active Navbar Highlight on Scroll =====
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active-link");
        }
    });
});

// ===== 9. Scroll Reveal Animations =====
const revealElements = document.querySelectorAll(
    ".section-header, .card, .impact-box, .gallery-card, .contact-card, .pathway-step, .partner-pill"
);

revealElements.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ===== 10. Back to Top Button =====
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
