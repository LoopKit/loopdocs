/*
 * RTL direction for Google-translated pages (Hebrew, Arabic, Persian...)
 *
 * Google Translate adds the class "translated-rtl" to <html> for RTL
 * languages but does not set dir="rtl". The Material theme's own RTL
 * styles (navigation drawer, admonition icons, etc.) key off dir="rtl",
 * so mirror the class onto the attribute. Removed again if the reader
 * switches back to English or to an LTR language.
 *
 * Works together with the translated-rtl rules in stylesheets/extra.css.
 */
(function () {
    var root = document.documentElement;

    function syncDir() {
        if (root.classList.contains("translated-rtl")) {
            if (root.getAttribute("dir") !== "rtl") {
                root.setAttribute("dir", "rtl");
            }
        } else if (root.getAttribute("dir") === "rtl") {
            root.removeAttribute("dir");
        }
    }

    syncDir();
    new MutationObserver(syncDir).observe(root, {
        attributes: true,
        attributeFilter: ["class"]
    });
})();
