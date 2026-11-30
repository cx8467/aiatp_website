// hero slideshow
{
  const box = document.getElementById("slideshow");
  const dotsBox = document.getElementById("slideshow-dots");
  const SECONDS = 5;

  if (box && dotsBox) {
    const slides = Array.from(box.querySelectorAll(".slide"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let timer = null;

    const dots = slides.map((slide, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.setAttribute("aria-label", "Show photo " + (i + 1) + " of " + slides.length);
      dot.addEventListener("click", () => {
        show(i);
        restart();
      });
      dotsBox.appendChild(dot);
      return dot;
    });

    function show(i) {
      slides[current].classList.remove("is-active");
      dots[current].removeAttribute("aria-current");
      current = i;
      slides[current].classList.add("is-active");
      dots[current].setAttribute("aria-current", "true");
    }

    function next() {
      if (current + 1 < slides.length) {
        show(current + 1);
      } else {
        show(0);
      }
    }

    function restart() {
      if (timer) {
        clearInterval(timer);
      }
      if (!reduceMotion) {
        timer = setInterval(next, SECONDS * 1000);
      }
    }

    show(0);
    if (slides.length > 1) {
      restart();
      // pause on hover
      box.addEventListener("mouseenter", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      });
      box.addEventListener("mouseleave", restart);
    } else {
      dotsBox.hidden = true;
    }
  }
}
