// ===============================
// TYPING EFFECT
// ===============================

var typed = new Typed("#typing", {

  strings: [
    "Frontend Developer",
    "lern Coding with (C, C++, Java, Python)",
    "Futuristic Web Creator",
    "Mern Stack Developer",
  ],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1500,
  loop: true

});

// ===============================
// CURSOR GLOW EFFECT
// ===============================

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";

  glow.style.top = e.clientY + "px";

});

// ===============================
// SMOOTH ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach((link) => {

    link.classList.remove("active");

    if (
      link.getAttribute("href").includes(current)
    ) {

      link.classList.add("active");

    }

  });

});

// ===============================
// MOBILE MENU
// ===============================

const hamburger = document.querySelector(".hamburger");

const navMenu = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

  navMenu.classList.toggle("show");

});

// ===============================
// CLOSE MENU AFTER CLICK
// ===============================

navLinks.forEach((link) => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("show");

  });

});

// ===============================
// REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
  ".project-card, .skill-card, .glass-card, .image-card"
);

const revealOnScroll = () => {

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {

    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {

      el.style.opacity = "1";

      el.style.transform = "translateY(0)";

    }

  });

};

revealElements.forEach((el) => {

  el.style.opacity = "0";

  el.style.transform = "translateY(80px)";

  el.style.transition = "all 1s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===============================
// PARALLAX EFFECT
// ===============================

window.addEventListener("scroll", () => {

  const scrolled = window.scrollY;

  document.querySelector(".blur1").style.transform =
    `translateY(${scrolled * 0.2}px)`;

  document.querySelector(".blur2").style.transform =
    `translateY(-${scrolled * 0.2}px)`;

});

// ===============================
// MAGNETIC BUTTON EFFECT
// ===============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {

  button.addEventListener("mousemove", (e) => {

    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;

    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform =
      `translate(${x * 0.15}px, ${y * 0.15}px)`;

  });

  button.addEventListener("mouseleave", () => {

    button.style.transform = "translate(0px,0px)";

  });

});

// ===============================
// CYBERPUNK RANDOM GLOW
// ===============================

setInterval(() => {

  document.body.style.boxShadow =
    `
    inset 0 0 100px rgba(
      ${Math.floor(Math.random() * 50)},
      255,
      255,
      0.03
    )
    `;

}, 2000);

// ===============================
// FAKE TERMINAL TYPING EFFECT
// ===============================

const terminalLines = document.querySelectorAll(
  ".terminal-box p"
);

terminalLines.forEach((line, index) => {

  line.style.opacity = "0";

  setTimeout(() => {

    line.style.transition = "0.5s";

    line.style.opacity = "1";

  }, index * 700);

});

// ===============================
// SCROLL TO TOP GLOW EFFECT
// ===============================

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  if (window.scrollY > 50) {

    header.style.boxShadow =
      "0 0 30px rgba(0,255,255,0.15)";

  } else {

    header.style.boxShadow =
      "0 0 20px rgba(0,255,255,0.05)";

  }

});

// ===============================
// PROJECT CARD 3D TILT EFFECT
// ===============================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;

    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;

    const rotateY = (centerX - x) / 20;

    card.style.transform =
      `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
      `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
      "rotateX(0) rotateY(0) translateY(0)";

  });

});

// ===============================
// LOADING SCREEN
// ===============================

window.addEventListener("load", () => {

  const loader = document.createElement("div");

  loader.classList.add("loader");

  loader.innerHTML = `
    <div class="loader-text">
      INITIALIZING SYSTEM...
    </div>
  `;

  document.body.appendChild(loader);

  Object.assign(loader.style, {

    position: "fixed",
    inset: "0",
    background: "#050816",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "99999",
    color: "#00ffff",
    fontFamily: "Orbitron",
    fontSize: "2rem",
    transition: "1s"

  });

  setTimeout(() => {

    loader.style.opacity = "0";

    setTimeout(() => {

      loader.remove();

    }, 1000);

  }, 1500);

});
// 3D IMAGE EFFECT

const card = document.querySelector(".image-card");

document.addEventListener("mousemove", (e) => {

  let x = (window.innerWidth / 2 - e.pageX) / 25;
  let y = (window.innerHeight / 2 - e.pageY) / 25;

  card.style.transform =
  `rotateY(${x}deg) rotateX(${-y}deg)`;

});