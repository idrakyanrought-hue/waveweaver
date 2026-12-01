// Normalize explicit index filenames without changing the site origin.
(() => {
  const paths = new Set(["/index.html", "/vi/index.html", "/privacy/index.html", "/vi/privacy/index.html", "/terms/index.html", "/vi/terms/index.html", "/resources/how-to-find-overseas-buyers/index.html", "/thank-you/index.html"]);
  if (paths.has(window.location.pathname)) {
    window.location.replace(window.location.pathname.slice(0, -10) + window.location.search + window.location.hash);
  }
})();
