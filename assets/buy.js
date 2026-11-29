/*
 * Buy page (owner, 2026-11-29): product → exact amount with a unique 3-digit order code → QRIS or DANA → confirm on
 * WhatsApp. Everything comes from config.js, so prices and payment methods change by editing that file only.
 * The order code (101–999) is added to the price so the owner can tell whose payment arrived; it stays the same for a
 * product while this browser tab is open (sessionStorage), so a refresh or a language switch never changes the amount.
 */
;(function () {
  'use strict'
  var S = window.SITE || {}
  var site = window.__site
  var $ = function (id) { return document.getElementById(id) }
  var rp = function (n) { return 'Rp ' + Number(n).toLocaleString('id-ID') }
  var tr = function (k) { return site.T[site.lang()][k] || '' }
  var fill = function (s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : '' }) }

  var PRODUCTS = ['unlimited', 'bisnis5', 'bisnis10']
  var products = S.products || {}
  var pay = S.payment || {}
  var methods = []
  if (pay.qris && site.set(pay.qris.image)) methods.push('qris')
  if (pay.dana && /^08\d{8,12}$/.test(pay.dana.number || '')) methods.push('dana')

  var available = PRODUCTS.filter(function (p) { return products[p] && products[p].price > 0 })
  if (!available.length || !methods.length || !site.set(S.whatsapp)) {
    $('buy').hidden = true
    $('closed').hidden = false
    return
  }

  var q = new URLSearchParams(location.search)
  var product = available.indexOf(q.get('p')) >= 0 ? q.get('p') : available[0]
  var method = null
  if (q.get('from') === 'app') $('from-app').hidden = false

  function code(p) {
    var key = 'pasin.code.' + p, c = 0
    try { c = Number(sessionStorage.getItem(key)) || 0 } catch (e) {}
    if (c < 101 || c > 999) {
      c = 101 + Math.floor(Math.random() * 899)
      try { sessionStorage.setItem(key, String(c)) } catch (e) {}
    }
    return c
  }
  function base(p) {
    var x = products[p]
    return S.earlyBird && x.earlyBird ? x.earlyBird : x.price
  }
  function amount() { return base(product) + code(product) }
  function name(p) { return tr('bp.p.' + p) }

  function card(group, value, checked, inner) {
    var b = document.createElement('button')
    b.type = 'button'
    b.className = 'choice'
    b.setAttribute('role', 'radio')
    b.setAttribute('aria-checked', String(checked))
    b.dataset.value = value
    b.innerHTML = inner
    b.addEventListener('click', function () {
      if (group === 'p') product = value
      else method = value
      render()
    })
    return b
  }

  function render() {
    // 1. products
    var pl = $('products'); pl.innerHTML = ''
    available.forEach(function (p) {
      var x = products[p], eb = S.earlyBird && x.earlyBird
      pl.appendChild(card('p', p, p === product,
        '<b>' + name(p) + '</b><small>' + tr('bp.pf.' + p) + '</small>' +
        '<span class="pr">' + rp(base(p)) + (eb ? ' <s>' + rp(x.price) + '</s>' : '') + '</span>'))
    })
    // 2. amount + why
    var c = code(product)
    $('amount').textContent = rp(amount())
    $('code-why').innerHTML = fill(tr('bp.why'), { code: '<b>' + c + '</b>', base: rp(base(product)) })
    // 3. methods
    var ml = $('methods'); ml.innerHTML = ''
    methods.forEach(function (m) {
      var logo = m === 'qris'
        ? '<span class="logo logo-pill qris-logo"><img src="assets/img/qris-logo.png" alt="QRIS" width="117" height="52" /></span>'
        : (site.set(pay.dana.logo) ? '<span class="logo logo-pill"><img src="' + pay.dana.logo + '" alt="DANA" width="103" height="30" /></span>' : '<span class="logo dana-logo">DANA</span>')
      ml.appendChild(card('m', m, m === method, logo + '<small>' + tr('bp.m.' + m) + '</small>'))
    })
    var a = rp(amount())
    $('detail-qris').hidden = method !== 'qris'
    $('detail-dana').hidden = method !== 'dana'
    if (method === 'qris') {
      var img = $('qris-img')
      if (img.getAttribute('src') !== pay.qris.image) img.src = pay.qris.image
      img.alt = tr('bp.qrisAlt')
      $('qris-steps').innerHTML = steps('bp.qrisSteps', a)
    }
    if (method === 'dana') {
      $('dana-number').textContent = pay.dana.number.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3')
      var n = $('dana-name'); n.hidden = !pay.dana.name; n.textContent = pay.dana.name ? fill(tr('bp.danaName'), { name: pay.dana.name }) : ''
      $('dana-steps').innerHTML = steps('bp.danaSteps', a)
    }
    // 4. confirm
    var btn = $('confirm')
    if (method) {
      var text = fill(tr('bp.wa'), { product: name(product), amount: a, method: method === 'qris' ? 'QRIS' : 'DANA', code: c })
      btn.href = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text)
      btn.removeAttribute('aria-disabled')
      $('confirm-hint').hidden = true
    } else {
      btn.removeAttribute('href')
      btn.setAttribute('aria-disabled', 'true')
      $('confirm-hint').hidden = false
    }
    $('more').href = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(tr('bp.waMore'))
  }

  function steps(key, a) {
    return tr(key).split('|').map(function (s) { return '<li>' + fill(s, { amount: '<b>' + a + '</b>' }) + '</li>' }).join('')
  }

  function copier(btn, text) {
    btn.addEventListener('click', function () {
      var done = function () {
        var old = btn.textContent
        btn.textContent = tr('bp.copied')
        setTimeout(function () { btn.textContent = old }, 1800)
      }
      if (navigator.clipboard) navigator.clipboard.writeText(text()).then(done, function () {})
    })
  }
  copier($('copy-amount'), function () { return String(amount()) })
  copier($('copy-dana'), function () { return pay.dana.number })

  document.addEventListener('site:lang', render)
  render()
})()
