/* Scroll reveals, skill bars, and the desktop custom cursor */

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  const skillCards = document.querySelectorAll(".skill-card");

  function showSkill(card) {
    card.classList.add("is-visible");
  }

  if (reduceMotion) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
    skillCards.forEach(showSkill);
  } else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    const skillObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            showSkill(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    skillCards.forEach(function (card) {
      skillObserver.observe(card);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
    skillCards.forEach(showSkill);
  }

  /* Custom cursor is desktop-only and never used on touch devices */
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const hoverCapable = window.matchMedia("(hover: hover)").matches;
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (!reduceMotion && finePointer && hoverCapable && cursorDot && cursorRing) {
    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    document.addEventListener("mousemove", function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = "translate(" + mouseX + "px, " + mouseY + "px) translate(-50%, -50%)";
    });

    function followRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = "translate(" + ringX + "px, " + ringY + "px) translate(-50%, -50%)";
      window.requestAnimationFrame(followRing);
    }

    followRing();

    document.querySelectorAll("a, button, input, textarea, .project-card").forEach(function (element) {
      element.addEventListener("mouseenter", function () {
        document.body.classList.add("cursor-hover");
      });
      element.addEventListener("mouseleave", function () {
        document.body.classList.remove("cursor-hover");
      });
    });
  }
})();
