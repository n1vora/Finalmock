document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const menuOverlay = document.querySelector(".menu-overlay");

    menuBtn.addEventListener("click", () => {
        menuOverlay.classList.toggle("active");
    });
});
