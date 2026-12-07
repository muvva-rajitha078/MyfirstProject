
// 1. MOBILE NAVIGATION

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});


// 2. TYPING ANIMATION

const typedRole = document.getElementById("typedRole");

const roleList = [
  "Python Development",
  "Backend Technologies",
  "Cloud Computing",
  "Software Development",
  "DevOps Fundamentals"
];

let currentRole = 0;
let currentCharacter = 0;
let isDeleting = false;

function runTypingAnimation() {
  const text = roleList[currentRole];

  if (!isDeleting) {
    typedRole.textContent =
      text.substring(0, currentCharacter + 1);

    currentCharacter++;

    if (currentCharacter === text.length) {
      isDeleting = true;
      setTimeout(runTypingAnimation, 1300);
      return;
    }
  } else {
    typedRole.textContent =
      text.substring(0, currentCharacter - 1);

    currentCharacter--;

    if (currentCharacter === 0) {
      isDeleting = false;

      currentRole =
        (currentRole + 1) % roleList.length;
    }
  }

  const speed = isDeleting ? 38 : 80;

  setTimeout(runTypingAnimation, speed);
}

runTypingAnimation();


// 3. SCROLL REVEAL

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  },
  {
    threshold: 0.12
  }
);

revealItems.forEach(item => {
  revealObserver.observe(item);
});


// 4. SCROLL PROGRESS BAR

const pageProgress = document.getElementById("pageProgress");

function updateProgress() {

  const scrollTop = window.scrollY;

  const totalHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const percentage =
    totalHeight > 0
      ? (scrollTop / totalHeight) * 100
      : 0;

  pageProgress.style.width = percentage + "%";
}

window.addEventListener("scroll", updateProgress);


// 5. HEADER SCROLL EFFECT

const header = document.getElementById("header");

function updateHeader() {

  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

}

window.addEventListener("scroll", updateHeader);


// 6. ACTIVE NAVIGATION

const pageSections =
  document.querySelectorAll("main section[id]");

const navItems =
  document.querySelectorAll(".navigation a[href^='#']");

const activeSectionObserver =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navItems.forEach(link => {

            link.classList.remove("active");

            if (
              link.getAttribute("href") ===
              "#" + entry.target.id
            ) {
              link.classList.add("active");
            }

          });

        }

      });

    },

    {
      rootMargin: "-35% 0px -55% 0px"
    }

  );

pageSections.forEach(section => {
  activeSectionObserver.observe(section);
});


// 7. BACK TO TOP BUTTON

const backToTop =
  document.getElementById("backToTop");

function updateBackToTop() {

  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// 8. AUTOMATIC FOOTER YEAR

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


// 9. SUBTLE MOUSE GLOW

const backgroundScene =
  document.querySelector(".background-scene");

let mouseAnimationFrame = null;

document.addEventListener("mousemove", event => {

  if (window.innerWidth < 760) return;

  if (mouseAnimationFrame) return;

  mouseAnimationFrame =
    requestAnimationFrame(() => {

      const x =
        (event.clientX / window.innerWidth) * 100;

      const y =
        (event.clientY / window.innerHeight) * 100;

      backgroundScene.style.backgroundImage = `
        radial-gradient(
          circle at ${x}% ${y}%,
          rgba(100, 155, 225, 0.11),
          transparent 34%
        ),
        radial-gradient(
          ellipse at 50% 0%,
          #1a2b4c 0%,
          transparent 55%
        ),
        linear-gradient(
          145deg,
          #080d19,
          #0d172b 55%,
          #080d19
        )
      `;

      mouseAnimationFrame = null;

    });

});


// 10. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {

  const clickedInsideMenu =
    navigation.contains(event.target);

  const clickedMenuButton =
    menuButton.contains(event.target);

  if (!clickedInsideMenu && !clickedMenuButton) {
    navigation.classList.remove("open");
  }

});


// 11. KEYBOARD ACCESSIBILITY

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    navigation.classList.remove("open");
  }

});


// 12. PAGE LOAD

window.addEventListener("load", () => {

  document.body.classList.add("page-loaded");

  updateProgress();
  updateHeader();
  updateBackToTop();

});
