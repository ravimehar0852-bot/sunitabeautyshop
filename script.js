document.getElementById('f').addEventListener('submit', function (e) {
  e.preventDefault();
  var v = function (id) { return document.getElementById(id).value; };
  var msg = 'Hi Sunita, I am ' + v('n') + '. I want to book ' + v('s') + ' on ' + v('d') + ' at ' + v('c') + '.';
  window.location.href = 'https://wa.me/917014015578?text=' + encodeURIComponent(msg);
});
