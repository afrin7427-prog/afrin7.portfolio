/* Marks the section tab for the part of the page in view (shown in italics). */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;

  var tabs = document.querySelectorAll('.tabs a[href^="#"]');
  var byId = {};
  tabs.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var link = byId[entry.target.id];
      if (!link) return;
      tabs.forEach(function (a) { a.removeAttribute('aria-current'); });
      link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
