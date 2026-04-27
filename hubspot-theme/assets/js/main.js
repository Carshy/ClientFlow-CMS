const revMobileToggle = document.querySelector("[data-rev-mobile-toggle]");
const revMobileMenu = document.querySelector("[data-rev-mobile-menu]");

if (revMobileToggle && revMobileMenu) {
  revMobileToggle.addEventListener("click", () => {
    const isOpen = !revMobileMenu.hasAttribute("hidden");

    if (isOpen) {
      revMobileMenu.setAttribute("hidden", "");
      revMobileToggle.setAttribute("aria-expanded", "false");
      revMobileToggle.textContent = "☰";
    } else {
      revMobileMenu.removeAttribute("hidden");
      revMobileToggle.setAttribute("aria-expanded", "true");
      revMobileToggle.textContent = "×";
    }
  });
}