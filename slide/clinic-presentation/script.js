// Slide navigation
let currentSlide = 1;
const totalSlides = document.querySelectorAll(".slide").length;
const slides = document.querySelectorAll(".slide");

// Update slide counter
document.getElementById("totalSlides").textContent = totalSlides;

// Create slide indicators
const indicatorsContainer = document.getElementById("slideIndicators");
for (let i = 1; i <= totalSlides; i++) {
  const indicator = document.createElement("div");
  indicator.className = "indicator";
  if (i === 1) indicator.classList.add("active");
  indicator.addEventListener("click", () => goToSlide(i));
  indicatorsContainer.appendChild(indicator);
}

// Navigation functions
function showSlide(n) {
  if (n > totalSlides) {
    currentSlide = totalSlides;
  } else if (n < 1) {
    currentSlide = 1;
  } else {
    currentSlide = n;
  }

  // Update slides
  slides.forEach((slide, index) => {
    slide.classList.remove("active", "prev");
    if (index + 1 === currentSlide) {
      slide.classList.add("active");
    } else if (index + 1 < currentSlide) {
      slide.classList.add("prev");
    }
  });

  // Update counter
  document.getElementById("currentSlide").textContent = currentSlide;

  // Update indicators
  const indicators = document.querySelectorAll(".indicator");
  indicators.forEach((indicator, index) => {
    indicator.classList.remove("active");
    if (index + 1 === currentSlide) {
      indicator.classList.add("active");
    }
  });
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    showSlide(currentSlide + 1);
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    showSlide(currentSlide - 1);
  }
}

function goToSlide(n) {
  showSlide(n);
}

// Event listeners
document.getElementById("nextBtn").addEventListener("click", nextSlide);
document.getElementById("prevBtn").addEventListener("click", prevSlide);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " ") {
    e.preventDefault();
    nextSlide();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    prevSlide();
  } else if (e.key === "Home") {
    e.preventDefault();
    goToSlide(1);
  } else if (e.key === "End") {
    e.preventDefault();
    goToSlide(totalSlides);
  }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

document
  .querySelector(".presentation-container")
  .addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

document
  .querySelector(".presentation-container")
  .addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

function handleSwipe() {
  const swipeThreshold = 50;
  if (touchEndX < touchStartX - swipeThreshold) {
    nextSlide(); // Swipe left
  } else if (touchEndX > touchStartX + swipeThreshold) {
    prevSlide(); // Swipe right
  }
}

// Prevent context menu on long press (mobile)
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest(".presentation-container")) {
    e.preventDefault();
  }
});

// Initialize
showSlide(1);

// Add smooth scrolling for slide content
slides.forEach((slide) => {
  slide.style.scrollBehavior = "smooth";
});

// Log slide views (for analytics if needed)
function logSlideView(slideNumber) {
  console.log(`Viewing slide ${slideNumber} of ${totalSlides}`);
}

// Call log function when slide changes
const originalShowSlide = showSlide;
showSlide = function (n) {
  originalShowSlide(n);
  logSlideView(currentSlide);
};
