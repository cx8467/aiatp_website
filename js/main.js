// Makes the sponsor row scroll in a seamless loop.
// It copies the sponsor list once, so the animation (which slides the row left by half
// its width) lands exactly where it started. You only ever list each sponsor once in the HTML.
{
  const track = document.getElementById("sponsor-track");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (track) {
    if (reduceMotion) {
      // Leave the list as-is: CSS shows it as a static, wrapped row.
    } else {
      const originals = Array.from(track.children);
      for (const item of originals) {
        const copy = item.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        track.appendChild(copy);
      }
    }
  }
}
