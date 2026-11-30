// loops the sponsor row by copying it once
{
  const track = document.getElementById("sponsor-track");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (track && !reduceMotion) {
    const originals = Array.from(track.children);
    for (const item of originals) {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    }
  }
}
