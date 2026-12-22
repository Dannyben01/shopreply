// ShopReply core logic — pure functions, no DOM, no network, no secrets.
// The rule engine only ever uses the seller's own catalogue data.
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ShopReplyCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  function fmt(n) {
    return '₦' + Number(n || 0).toLocaleString('en-NG');
  }

  // Find the catalogue item a customer message is about, by keyword overlap.
  // Returns null when nothing matches — callers must ask, never guess.
  function matchItem(text, items) {
    const t = String(text || '').toLowerCase();
    let best = null;
    let score = 0;
    (items || []).forEach(function (item) {
      let s = 0;
      (item.name + ' ' + (item.keys || ''))
        .toLowerCase()
        .split(/\W+/)
        .forEach(function (w) {
          if (w.length > 2 && t.includes(w)) s++;
        });
      if (s > score) {
        score = s;
        best = item;
      }
    });
    return score ? best : null;
  }

  // Negotiation floor: at most 5% off, rounded to the nearest ₦100.
  function bestPrice(price) {
    return Math.round((price * 0.95) / 100) * 100;
  }

  function orderTotal(item, qty, zone) {
    const q = Math.min(Math.max(parseInt(qty, 10) || 1, 1), 10);
    const subtotal = item.price * q;
    const fee = zone ? zone.fee : null;
    return { qty: q, subtotal: subtotal, fee: fee, total: fee === null ? null : subtotal + fee };
  }

  function findZone(text, zones) {
    const t = String(text || '').toLowerCase();
    return (zones || []).find(function (z) { return t.includes(z.city.toLowerCase()); }) || null;
  }

  return { fmt: fmt, matchItem: matchItem, bestPrice: bestPrice, orderTotal: orderTotal, findZone: findZone };
});
