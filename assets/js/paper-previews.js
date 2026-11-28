const player = document.querySelector(".paper-player");
const screen = player.querySelector(".player-screen");

document.querySelectorAll(".play-preview").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !player.showModal) return;
    event.preventDefault();
    const frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.youtube + "?autoplay=1&playsinline=1";
    frame.title = link.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    player.querySelector("a").href = link.href;
    screen.replaceChildren(frame);
    player.showModal();
  });
});
player.addEventListener("close", () => screen.replaceChildren());

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  }, { threshold: 0.5 });
  document.querySelectorAll(".paper-preview video").forEach((video) => observer.observe(video));
}
