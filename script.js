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
    { title: "RF Front-End for Multi-GNSS", category: "pnt", label: "PNT & Navigation" },
    { title: "Trapped-Ion Optical Atomic Clock", category: "pnt", label: "PNT & Navigation" },
    { title: "Blind-School Navigation", category: "pnt", label: "PNT & Navigation" },
    { title: "5G-GNSS Drone Positioning", category: "pnt", label: "PNT & Navigation" },
    { title: "Quantum-Based Underwater PNT", category: "pnt", label: "PNT & Navigation" },
    { title: "Inch-Level Digital Bharat Positioning", category: "pnt", label: "PNT & Navigation" },
    { title: "Multi-UAV Indoor RF Mapping", category: "pnt", label: "PNT & Navigation" },
    { title: "NavIC Reflectometry for Agriculture", category: "pnt", label: "PNT & Navigation" },
    { title: "NavIC Air-Quality Surveillance", category: "pnt", label: "PNT & Navigation" },
    { title: "NavIC Open-Hardware Drone", category: "pnt", label: "PNT & Navigation" },

    // 8 Advanced Sensing & Geo-Intelligence
    { title: "Hyperspectral Remote-Sensing Camera", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "Small-Object Aerial Detection & Tracking", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "Indigenous FBG Interrogator", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "Microwave Spintronics Radar", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "LLM GeoMapper", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "Agricultural Water SDSS", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "Targeted Spraying for Precision Agriculture", category: "sensing", label: "Sensing & Geo-Intel" },
    { title: "UAV-LiDAR Topographic Mapping", category: "sensing", label: "Sensing & Geo-Intel" },

    // 5 Autonomous & GPS-Denied Systems
    { title: "AI-Augmented Underwater Vehicle", category: "autonomous", label: "Autonomous Systems" },
    { title: "Autonomous Underwater Navigation & Mapping", category: "autonomous", label: "Autonomous Systems" },
    { title: "Federated Underwater LiDAR Classification", category: "autonomous", label: "Autonomous Systems" },
    { title: "ROS-Based AUV Mapping", category: "autonomous", label: "Autonomous Systems" },
    { title: "Coral-Reef Monitoring ROV", category: "autonomous", label: "Autonomous Systems" },

    // 3 Societal & Connected Applications
    { title: "Livestock & Goods Tracking", category: "societal", label: "Societal Apps" },
    { title: "Real-Time Public Transport Monitoring", category: "societal", label: "Societal Apps" },
    { title: "AR Platform for Tirumala Darshan", category: "societal", label: "Societal Apps" }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "all";

function renderProjects() {
    const filtered = projectsData.filter(
        (project) => activeCategory === "all" || project.category === activeCategory
    );

    projectsGrid.innerHTML = filtered
        .map(
            (project) => `
        <div class="project-card">
          <span class="project-badge">${project.label}</span>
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