// ==========================================
// KOST BU LILIK
// MODERN LUXURY WEBSITE
// JAVASCRIPT
// ==========================================

"use strict";


// ==========================================
// 1. ELEMENT WEBSITE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

const navLinks = document.querySelectorAll(".nav-link");

const currentYear = document.getElementById("currentYear");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

const roomCards = document.querySelectorAll(".room-card");

const revealElements = document.querySelectorAll(".reveal");


// ==========================================
// 2. TAHUN OTOMATIS FOOTER
// ==========================================

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// ==========================================
// 3. NAVIGASI MOBILE
// ==========================================

function openMobileMenu() {
  if (!menuToggle || !primaryNav) return;

  primaryNav.classList.add("open");
  menuToggle.classList.add("active");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Tutup menu navigasi");

  document.body.classList.add("no-scroll");
}


function closeMobileMenu() {
  if (!menuToggle || !primaryNav) return;

  primaryNav.classList.remove("open");
  menuToggle.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Buka menu navigasi");

  document.body.classList.remove("no-scroll");
}


if (menuToggle && primaryNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = primaryNav.classList.contains("open");

    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }

  });

}


// ==========================================
// 4. NAVIGASI OTOMATIS MENUTUP MENU
// ==========================================

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    closeMobileMenu();

  });

});


// Tutup menu ketika pengguna mengklik luar navbar

document.addEventListener("click", event => {

  if (!primaryNav || !menuToggle) return;

  const clickedInsideMenu = primaryNav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMobileMenu();
  }

});


// Tutup menu ketika tombol Escape ditekan

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeMobileMenu();
    closeLightbox();
  }

});


// ==========================================
// 5. NAVBAR AKTIF SESUAI SECTION
// ==========================================

function setActiveNavigation(id) {

  navLinks.forEach(link => {

    const target = link.getAttribute("href");

    link.classList.toggle(
      "active",
      target === "#" + id
    );

  });

}


const observedSections = document.querySelectorAll(
  "#tentang, #kamar, #fasilitas, #galeri, #lokasi"
);


if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        setActiveNavigation(entry.target.id);

      }

    });

  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "-90px 0px -45% 0px"
  });


  observedSections.forEach(section => {

    sectionObserver.observe(section);

  });

}


// Navigasi kembali ke beranda ketika di bagian paling atas

window.addEventListener("scroll", () => {

  if (window.scrollY < 250) {
    setActiveNavigation("top");
  }

}, {
  passive: true
});


// ==========================================
// 6. ANIMASI SCROLL REVEAL
// ==========================================

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");

        revealObserver.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });


  revealElements.forEach(element => {

    revealObserver.observe(element);

  });

} else {

  // Fallback untuk browser lama

  revealElements.forEach(element => {

    element.classList.add("is-visible");

  });

}


// ==========================================
// 7. LIGHTBOX GALERI KAMAR
// ==========================================

let previousFocusedElement = null;


function openLightbox(imageUrl, imageTitle) {

  if (!lightbox || !lightboxImage || !lightboxCaption) {
    return;
  }

  if (!imageUrl) {
    console.warn("Alamat foto tidak ditemukan.");
    return;
  }

  previousFocusedElement = document.activeElement;

  lightboxImage.src = imageUrl;
  lightboxImage.alt = imageTitle || "Foto kamar Kost Bu Lilik";

  lightboxCaption.textContent =
    imageTitle || "Galeri Kost Bu Lilik";

  lightbox.classList.add("active");

  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");

  if (lightboxClose) {
    lightboxClose.focus();
  }

}


function closeLightbox() {

  if (!lightbox || !lightboxImage) return;

  if (!lightbox.classList.contains("active")) {
    return;
  }

  lightbox.classList.remove("active");

  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("no-scroll");

  lightboxImage.src = "";

  if (
    previousFocusedElement &&
    typeof previousFocusedElement.focus === "function"
  ) {

    previousFocusedElement.focus();

  }

}


// ==========================================
// 8. KLIK FOTO KAMAR
// ==========================================

roomCards.forEach(card => {

  card.addEventListener("click", () => {

    const imageUrl = card.getAttribute("data-image");

    const imageTitle = card.getAttribute("data-title");

    openLightbox(imageUrl, imageTitle);

  });

});


// ==========================================
// 9. TOMBOL TUTUP LIGHTBOX
// ==========================================

if (lightboxClose) {

  lightboxClose.addEventListener("click", () => {

    closeLightbox();

  });

}


// Tutup ketika pengguna mengklik area luar foto

if (lightbox) {

  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

      closeLightbox();

    }

  });

}


// ==========================================
// 10. PENCEGAHAN LINK KOSONG
// ==========================================

document.querySelectorAll('a[href="#"]').forEach(link => {

  link.addEventListener("click", event => {

    event.preventDefault();

  });

});


// ==========================================
// 11. RESPONSIVE MENU
// ==========================================

window.addEventListener("resize", () => {

  if (window.innerWidth > 850) {

    closeMobileMenu();

  }

});


// ==========================================
// 12. STATUS WEBSITE
// ==========================================

console.log(
  "%cKOST BU LILIK",
  "color: #173b2d; font-size: 20px; font-weight: bold;"
);

console.log(
  "%cWebsite berhasil menjalankan JavaScript.",
  "color: #78936c; font-size: 12px;"
);