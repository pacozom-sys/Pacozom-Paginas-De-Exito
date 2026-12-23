/* Cuenta atrás de EJEMPLO con tip de marketing (mini clase). NO está conectada a ningún precio ni oferta.
   Uso: <aside class="book-offer cuenta-tip" data-inicio="2026-12-01T00:00:00+01:00" data-ciclo-meses="1" data-ciclo-dias="0">
          <button class="book-offer-timer" aria-expanded="false" aria-controls="ID_DEL_TIP"> ...spans data-unit="mo|d|h|m|s" y data-lbl... </button>
          <div id="ID_DEL_TIP" class="book-offer-tip" hidden>...</div>
        </aside>
   Se repite sola cada ciclo (meses de calendario + días), igual para todos los visitantes y nunca se queda a cero.
   Mismo cálculo que la cuenta atrás del libro (paginahome.html). */
(function () {
  'use strict';

  var nombres = {
    mo: ['mes', 'meses'], d: ['día', 'días'], h: ['hora', 'horas'],
    m: ['minuto', 'minutos'], s: ['segundo', 'segundos']
  };

  function pad(n) { return String(n).padStart(2, '0'); }

  // Suma meses de calendario sin desbordar (31 ene + 1 mes = 28/29 feb).
  function addMonths(t, n) {
    var d = new Date(t);
    var dia = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() + n);
    var ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(Math.min(dia, ultimo));
    return d.getTime();
  }

  function init(box) {
    var timer = box.querySelector('.book-offer-timer, .cuenta-tip-toggle');
    var tip = timer ? document.getElementById(timer.getAttribute('aria-controls')) : null;
    var inicio = new Date(box.getAttribute('data-inicio')).getTime();
    var cicloMeses = parseInt(box.getAttribute('data-ciclo-meses'), 10);
    var cicloDias = parseInt(box.getAttribute('data-ciclo-dias'), 10);
    if (isNaN(inicio)) inicio = Date.UTC(2026, 10, 30, 23, 0, 0);
    if (isNaN(cicloMeses)) cicloMeses = 1;
    if (isNaN(cicloDias)) cicloDias = 0;
    if (cicloMeses <= 0 && cicloDias <= 0) cicloDias = 1;

    var nums = {}, lbls = {};
    Object.keys(nombres).forEach(function (k) {
      nums[k] = box.querySelector('[data-unit="' + k + '"]');
      lbls[k] = box.querySelector('[data-lbl="' + k + '"]');
    });
    var conMeses = !!nums.mo;

    function finCiclo(n) {
      return addMonths(inicio, n * cicloMeses) + n * cicloDias * 86400000;
    }

    var n = 1;
    function siguienteFin(ahora) {
      while (finCiclo(n) <= ahora) n++;
      while (n > 1 && finCiclo(n - 1) > ahora) n--;
      return finCiclo(n);
    }

    function update() {
      var ahora = Date.now();
      var fin = siguienteFin(ahora);
      var meses = 0;
      if (conMeses) { while (addMonths(ahora, meses + 1) <= fin) meses++; }
      var resto = Math.floor((fin - addMonths(ahora, meses)) / 1000);
      var v = {
        mo: meses,
        d: Math.floor(resto / 86400),
        h: Math.floor((resto % 86400) / 3600),
        m: Math.floor((resto % 3600) / 60),
        s: resto % 60
      };
      Object.keys(v).forEach(function (k) {
        if (nums[k]) nums[k].textContent = pad(v[k]);
        if (lbls[k]) lbls[k].textContent = nombres[k][v[k] === 1 ? 0 : 1];
      });
    }

    update();
    setInterval(update, 1000);

    if (timer && tip) {
      timer.addEventListener('click', function () {
        var abierto = timer.getAttribute('aria-expanded') === 'true';
        timer.setAttribute('aria-expanded', abierto ? 'false' : 'true');
        tip.hidden = abierto;
      });
    }
  }

  function initAll() {
    Array.prototype.forEach.call(document.querySelectorAll('.book-offer.cuenta-tip, [data-cuenta-tip]'), init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
