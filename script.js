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

// Google Forms wiring: site forms post into a hidden iframe so the visitor
// stays on the page; on submit we swap the form for its success message.
(function () {
  var frame = document.createElement('iframe');
  frame.name = 'mim-gform-frame';
  frame.style.display = 'none';
  frame.setAttribute('aria-hidden', 'true');
  document.body.appendChild(frame);
  document.querySelectorAll('form.gform').forEach(function (form) {
    form.addEventListener('submit', function () {
      var box = form.closest('.formbox');
      setTimeout(function () {
        form.style.display = 'none';
        if (box) {
          var s = box.querySelector('.form-success');
          if (s) { s.hidden = false; }
        }
      }, 600);
    });
  });
})();
