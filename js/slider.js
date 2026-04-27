/* ====================== */
/* HERO IMAGE SLIDER */
/* Only runs on pages that have #heroImage */
/* ====================== */

const heroImage = document.getElementById("heroImage");

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1600",
  "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=1600",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600"
];

let current = 0;

function showSlide() {
  if (heroImage) {
    heroImage.src = images[current];
  }
}

function nextSlide() {
  current = (current + 1) % images.length;
  showSlide();
}

function prevSlide() {
  current = (current - 1 + images.length) % images.length;
  showSlide();
}

/* Only start auto-slide if hero image exists on this page */
if (heroImage) {
  showSlide();
  setInterval(nextSlide, 4000);
}