const images = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const filterBtns = document.querySelectorAll(".filters button");

let currentIndex = 0;
let visibleImages = [...images];

// Open lightbox
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = visibleImages.indexOf(img);
    openLightbox();
  });
});

function openLightbox() {
  lightbox.style.display = "flex";
  lightboxImg.src = visibleImages[currentIndex].src;
}

closeBtn.onclick = () => lightbox.style.display = "none";

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % visibleImages.length;
  openLightbox();
};

prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
  openLightbox();
};

// Filters
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.filter;
    visibleImages = [];

    images.forEach(img => {
      if (category === "all" || img.dataset.category === category) {
        img.style.display = "block";
        visibleImages.push(img);
      } else {
        img.style.display = "none";
      }
    });
  });
});

document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") {
      nextBtn.click();
    }
    if (e.key === "ArrowLeft") {
      prevBtn.click();
    }
    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  }
});
