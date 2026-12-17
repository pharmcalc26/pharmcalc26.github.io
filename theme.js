/* Applies the saved theme before the page paints, so there is no flash of the
   other theme. The switch itself lives in app.js. */
(function () {
  try {
    var t = localStorage.getItem("pharmcalc_theme_v1");
    if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
