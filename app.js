
(function () {
  var KEY = 'hafez-cart';
  function getCart() { try { return +localStorage.getItem(KEY) || 0; } catch (e) { return 0; } }
  function setCart(n) { try { localStorage.setItem(KEY, n); } catch (e) {} paint(); }
  function paint() { var c = document.getElementById('cart-count'); if (c) c.textContent = getCart(); }
  paint();

  // store page: quantity, add to cart, switch featured product
  var qty = document.getElementById('qty');
  if (qty) {
    var n = 1, cur = 0, P = window.PRODUCTS || [];
    var set = function (v) { n = Math.max(1, Math.min(20, v)); qty.textContent = n; };
    document.getElementById('qty-minus').onclick = function () { set(n - 1); };
    document.getElementById('qty-plus').onclick = function () { set(n + 1); };
    document.getElementById('add').onclick = function () {
      setCart(getCart() + n);
      document.getElementById('added').textContent = 'أُضيف ' + n + ' × ' + P[cur].n + ' إلى السلة.';
    };
    var show = function (i) {
      var p = P[i]; if (!p) return; cur = i; set(1);
      var img = document.getElementById('p-img'); img.src = 'images/' + p.f; img.alt = p.n;
      ['name', 'spec', 'price', 'desc'].forEach(function (k) {
        document.getElementById('p-' + k).textContent = p[{name: 'n', spec: 's', price: 'p', desc: 'd'}[k]];
      });
      document.getElementById('added').textContent = '';
      document.querySelectorAll('.mini').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === i)); });
    };
    document.querySelectorAll('.mini').forEach(function (b) {
      b.onclick = function () { show(+b.dataset.i); window.scrollTo({top: 0, behavior: 'smooth'}); };
    });
    var m = location.hash.match(/^#p(\d)$/); if (m) show(+m[1]);
  }

  // contact form: inline validation, no real submission
  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var check = function (id, err, test, msg) {
      var el = document.getElementById(id), bad = !test(el.value.trim());
      el.setAttribute('aria-invalid', bad); document.getElementById(err).textContent = bad ? msg : '';
      if (bad && ok) { el.focus(); ok = false; }
    };
    check('f-name', 'e-name', function (v) { return v.length > 1; }, 'اكتب اسمك.');
    check('f-mail', 'e-mail', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'اكتب بريدًا إلكترونيًا صحيحًا، مثل name@mail.com');
    check('f-msg', 'e-msg', function (v) { return v.length > 4; }, 'اكتب رسالتك.');
    document.getElementById('sent').textContent = ok ? 'وصلت رسالتك، شكرًا لك. سنرد خلال يوم عمل.' : '';
    if (ok) form.reset();
  });
})();
