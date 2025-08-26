// Toggle Menu for Mobile
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
// Fade-in on scroll
const faders = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;

  faders.forEach(fader => {
    const boxTop = fader.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      fader.classList.add("show");
    }
  });
});
// Typing Carousel Effect
const typingElement = document.querySelector(".typing");
const words = ["Brian", "a Developer", "a Designer", "a Tech Enthusiast"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 120; // typing speed in ms
let deletingSpeed = 60; // deleting speed in ms
let delayBetweenWords = 1000; // pause before typing next word

function typeEffect() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let timeout = isDeleting ? deletingSpeed : typingSpeed;

  if (!isDeleting && charIndex === currentWord.length) {
    timeout = delayBetweenWords;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    timeout = typingSpeed;
  }

  setTimeout(typeEffect, timeout);
}

typeEffect();