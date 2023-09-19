window.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.querySelector(".sidebar");
    const navbar = document.querySelector("#navbar");
    const mainContent = document.querySelector(".main-content")
    function updateNavbarWidth() {
        const sidebarWidth = sidebar.offsetWidth;
        const newNavbarWidth = `calc(100% - ${sidebarWidth}px`
        navbar.style.width = newNavbarWidth;
        mainContent.style.marginleft = sidebarWidth.style.width = (sidebar.classList.contains("collapsed") ? "72px" : "250px");
    }
    function toggleSiderbarCollapse() {
        sidebar.classList.toggle("collapsed");
        updateNavbarWidth();
    }
    updateNavbarWidth();

    window.addEventListener("resize", updateNavbarWidth);
})