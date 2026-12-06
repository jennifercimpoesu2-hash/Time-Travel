// Responsive navigation menu
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".tt-menu-toggle");
    const navLinks = document.querySelector(".tt-nav-links");
    if (!menuToggle || !navLinks)
        return;
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";
    });
});
