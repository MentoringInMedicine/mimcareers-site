// MIM Careers — small shared script.
// FAQ accordions use native <details> elements and need no JavaScript.
// This file only smooth-scrolls in-page anchors (e.g. the interest-list
// form link on the phlebotomy page) with a small offset for the sticky bar.
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', id);
        }
      }
    });
  });
})();
