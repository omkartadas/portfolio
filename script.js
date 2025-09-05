// Navbar highlight
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav a"); // use for active link highlight

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 70;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

document.querySelectorAll(".thumb").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.getAttribute("data-full") || img.src;
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", e => {
  if (e.target !== lightboxImg) lightbox.style.display = "none";
});

// Experience video hover play/pause
document.querySelectorAll(".experience-card").forEach(card => {
  const video = card.querySelector("video");
  card.addEventListener("mouseenter", () => {
    if (video) {
      video.currentTime = 0;
      video.play();
    }
  });
  card.addEventListener("mouseleave", () => {
    if (video) video.pause();
  });
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  navList.classList.toggle('show');
});

// Close mobile menu when a link is clicked
navItems.forEach(link => {
  link.addEventListener('click', () => {
    if (navList.classList.contains('show')) {
      navList.classList.remove('show');
    }
  });
});
