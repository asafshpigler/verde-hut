'use strict';

const preloader = document.querySelector("[data-preaload]");

window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});



/**
 * HEADER
 */

const header = document.querySelector("[data-header]");



/**
 * HERO SLIDER
 */

const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

let currentSlidePos = 0;
let lastActiveSliderItem = heroSliderItems[0];

const updateSliderPos = function () {
  lastActiveSliderItem.classList.remove("active");
  heroSliderItems[currentSlidePos].classList.add("active");
  lastActiveSliderItem = heroSliderItems[currentSlidePos];
}

const slideNext = function () {
  if (currentSlidePos >= heroSliderItems.length - 1) {
    currentSlidePos = 0;
  } else {
    currentSlidePos++;
  }

  updateSliderPos();
}

const slidePrev = function () {
  if (currentSlidePos <= 0) {
    currentSlidePos = heroSliderItems.length - 1;
  } else {
    currentSlidePos--;
  }

  updateSliderPos();
}



/**
 * auto slide
 */

let autoSlideInterval;

const autoSlide = function () {
  autoSlideInterval = setInterval(function () {
    slideNext();
  }, 7000);
}

const restartAutoSlide = function () {
  clearInterval(autoSlideInterval);
  autoSlide();
}

heroSliderNextBtn.addEventListener("click", function () {
  slideNext();
  restartAutoSlide();
});

heroSliderPrevBtn.addEventListener("click", function () {
  slidePrev();
  restartAutoSlide();
});

window.addEventListener("load", autoSlide);



/**
 * PARALLAX CAKES
 */

const cakeSection = document.querySelector(".cake-section");
const cakes = cakeSection.querySelectorAll(".cake");

function parallaxEffect() {
  if (window.scrollY >= 100) {
    header.classList.add("light-mode");
  } else {
    header.classList.remove("light-mode");
  }

  const sectionRect = cakeSection.getBoundingClientRect();
  const distanceFromViewportCenter = sectionRect.top + sectionRect.height / 2 - window.innerHeight / 2;

  cakes.forEach((cake) => {
    const speed = cake.dataset.speed || 0;
    cake.style.transform = `translateY(${-distanceFromViewportCenter * speed / 10}px)`;
  });
}

window.addEventListener("scroll", () => {
  requestAnimationFrame(parallaxEffect);
});

window.addEventListener("resize", parallaxEffect);

parallaxEffect();
