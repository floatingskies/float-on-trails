// Mark the navigation entry that matches the current url. The server already
// renders the active state; this covers the 404 page and subpath visits.
(function () {
  "use strict";

  var path = window.location.pathname.replace(/\/+$/, "") || "/";
  var links = document.querySelectorAll("#site-navigation a");

  links.forEach(function (link) {
    var url;
    try {
      url = new URL(link.href, window.location.origin);
    } catch (error) {
      return;
    }
    if (url.origin !== window.location.origin) {
      return;
    }
    var target = url.pathname.replace(/\/+$/, "") || "/";
    var matches =
      target === path ||
      (target !== "/" && path.indexOf(target + "/") === 0);
    if (matches) {
      links.forEach(function (other) {
        other.classList.remove("active");
        other.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
})();
