const irises = document.querySelectorAll(".eye-iris");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const matrixLinks = document.querySelectorAll(".matrix-link");

document.addEventListener("mousemove", (e) => {
  irises.forEach((iris) => {
    const eyeWhite = iris.parentElement;
    const rect = eyeWhite.getBoundingClientRect();

    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - eyeCenterX;
    const dy = e.clientY - eyeCenterY;

    const angle = Math.atan2(dy, dx);

    const maxMoveX = 8;
    const maxMoveY = 4;

    const moveX = Math.cos(angle) * maxMoveX;
    const moveY = Math.sin(angle) * maxMoveY;

    iris.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
  });
});

if (toggle) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

matrixLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    let iteration = 0;
    const originalText = link.getAttribute("data-text");

    clearInterval(link._interval);

    link._interval = setInterval(() => {
      link.innerText = originalText
        .split("")
        .map((letter, index) => {
          if (index < iteration) return originalText[index];
          return letters[Math.floor(Math.random() * letters.length)];
        })
        .join("");

      if (iteration >= originalText.length) {
        clearInterval(link._interval);
      }

      iteration += 1 / 3;
    }, 30);
  });

  link.addEventListener("mouseleave", () => {
    link.innerText = link.getAttribute("data-text");
    clearInterval(link._interval);
  });
}); 