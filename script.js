var $ = function (s) { return document.querySelector(s); };
var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

var burger = $('.burger');
function menu(open) { burger.setAttribute('aria-expanded', open); $('#menu').classList.toggle('open', open); }
burger.onclick = function () { menu(burger.getAttribute('aria-expanded') !== 'true'); };
$$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });

if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
  });
  $$('.reveal').forEach(function (el) { io.observe(el); });
} else { document.documentElement.className = ''; }

$$('.filters button').forEach(function (b) {
  b.onclick = function () {
    $$('.filters button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    $$('.shot').forEach(function (s) { s.hidden = b.dataset.f !== 'all' && s.dataset.cat !== b.dataset.f; });
  };
});

if ($('.shot')) {
  var box = document.createElement('dialog');
  box.className = 'box';
  box.innerHTML = '<button class="x" aria-label="Close">×</button><button class="prev" aria-label="Previous">‹</button><img alt=""><button class="next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  var list = [], n = 0;
  var show = function (i) { n = (i + list.length) % list.length; var im = box.querySelector('img'); im.src = list[n].src; im.alt = list[n].alt; };
  $$('.shot').forEach(function (s) {
    s.onclick = function () {
      list = $$('.shot:not([hidden]) img');
      show(list.indexOf(s.querySelector('img')));
      box.showModal();
    };
  });
  box.querySelector('.x').onclick = function () { box.close(); };
  box.querySelector('.prev').onclick = function () { show(n - 1); };
  box.querySelector('.next').onclick = function () { show(n + 1); };
  box.onclick = function (e) { if (e.target === box) box.close(); };
  box.onkeydown = function (e) { if (e.key === 'ArrowLeft') show(n - 1); if (e.key === 'ArrowRight') show(n + 1); };
}

var form = $('#book');
if (form) {
  var wanted = new URLSearchParams(location.search).get('service');
  if (wanted) form.elements.service.value = wanted;
  form.onsubmit = function (e) {
    e.preventDefault();
    var labels = { name: 'Name', phone: 'Phone', email: 'Email', service: 'Service', date: 'Event date', location: 'Location', message: 'Message' };
    var lines = ['Hello Sunita, I would like to book an appointment.'];
    Object.keys(labels).forEach(function (k) {
      var v = form.elements[k].value.trim();
      if (v) lines.push(labels[k] + ': ' + v);
    });
    window.location.href = 'https://wa.me/917014015578?text=' + encodeURIComponent(lines.join('\n'));
  };
}
