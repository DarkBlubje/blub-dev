
document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.querySelector(".sidebar");
    const toggle = document.querySelector(".sidebar__toggle");

    if (!sidebar || !toggle) return;

    toggle.addEventListener("click", () => {
        const isCollapsed = sidebar.classList.toggle("collapsed");
        toggle.setAttribute("aria-expanded", String(!isCollapsed));
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname;

    document.querySelectorAll(".sidebar__button").forEach(link => {
        const href = link.getAttribute("href");

        if (href && href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});