const yearElement = document.getElementById("year");
const greetingElement = document.getElementById("greeting");
const themeToggle = document.getElementById("themeToggle");
const revealElements = document.querySelectorAll(".reveal");
const tiltCards = document.querySelectorAll(".tilt-card");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const openLightboxImages = document.querySelectorAll(".open-lightbox");

const currentYear = new Date().getFullYear();
const currentHour = new Date().getHours();

yearElement.textContent = currentYear;

let greetingText = "Thanks for visiting my portfolio.";

if (currentHour < 12) {
  greetingText = "Good morning! Welcome to my portfolio.";
} else if (currentHour < 18) {
  greetingText = "Good afternoon! Welcome to my portfolio.";
} else {
  greetingText = "Good evening! Welcome to my portfolio.";
}

greetingElement.textContent = greetingText;

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      element.classList.add("visible");
    }
  });
};

revealOnScroll();
window.addEventListener("scroll", revealOnScroll);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const box = card.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;

    const rotateX = -((y - box.height / 2) / 18);
    const rotateY = (x - box.width / 2) / 18;

    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
};

openLightboxImages.forEach((image) => {
  image.addEventListener("click", () => {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});
