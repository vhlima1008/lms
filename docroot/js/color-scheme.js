(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const root = document.documentElement;
    const themeColor = document.querySelector('meta[name="theme-color"]')
        ?? document.head.appendChild(document.createElement("meta"));
    themeColor.name = "theme-color";

    function apply() {
        root.dataset.bsTheme = system.matches ? "dark" : "light";
        const color = getComputedStyle(root).getPropertyValue("--lms-surface").trim();
        if (color)
            themeColor.content = color;
    }

    system.addEventListener("change", apply);
    if (document.readyState !== "complete")
        window.addEventListener("load", apply, { once: true });
    apply();
})();
