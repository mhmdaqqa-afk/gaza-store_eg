/* GAZA STORE — Supabase REST adapter for static hosting (public read-only, with local fallback) */
(function () {
  'use strict';
  var orig = window.fetch.bind(window);
  var SB = 'https://utyimbdqnzwcfdecikbb.supabase.co';
  var KEY = 'sb_publishable_4m7QFfPe6sfvZGj3LeDJXw_vxZb3viG';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  var LOCAL = {
    '/api/products': './data-products.json',
    '/api/storefront': './data-storefront.json',
    '/api/categories': './data-categories.json',
    '/api/reviews': './data-reviews.json'
  };

  function ok(data) {
    return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
  function local(key) {
    return orig(LOCAL[key] || './data-empty.json').then(function (r) { return r.ok ? r : ok([]); });
  }
  function sb(table, qs) {
    return orig(SB + '/rest/v1/' + table + (qs || ''), { headers: H }).then(function (r) {
      if (!r.ok) throw new Error('Supabase ' + r.status);
      return r.json();
    });
  }
  function storefront() {
    return Promise.all([
      sb('categories', '?is_active=eq.true&order=sort_order'),
      sb('banners', '?is_active=eq.true&order=sort_order'),
      sb('pages', '?is_published=eq.true&order=id'),
      sb('social_links', '?is_active=eq.true&order=sort_order'),
      sb('settings'),
      sb('payment_methods', '?is_active=eq.true&order=sort_order'),
      sb('delivery_methods', '?is_active=eq.true&order=sort_order'),
      sb('salon_services', '?is_active=eq.true&order=sort_order'),
      sb('faqs', '?is_published=eq.true&order=sort_order')
    ]).then(function (a) {
      var settings = {};
      (a[4] || []).forEach(function (row) { settings[row.key] = row.value; });
      return ok({
        categories: a[0], banners: a[1], pages: a[2], socialLinks: a[3],
        settings: settings, paymentMethods: a[5], deliveryMethods: a[6],
        salonServices: a[7], faqs: a[8]
      });
    });
  }
  function products(params) {
    return sb('products', '?select=*,product_images(*),product_variants(*),categories(name,slug)&is_published=eq.true&order=created_at.desc&limit=200')
      .then(function (rows) {
        var r = rows || [];
        if (params.get('limit')) r = r.slice(0, Math.min(Number(params.get('limit')) || 100, 200));
        var cat = params.get('category');
        if (cat) {
          var meta = null;
          r.forEach(function (p) { if (p.categories && p.categories.slug === cat) meta = p.categories; });
          if (meta && meta.collection_key === 'offers') r = r.filter(function (p) { return Number(p.discount_percent) > 0; });
          else if (meta && meta.collection_key === 'featured') r = r.filter(function (p) { return p.is_featured; });
          else if (meta && meta.collection_key === 'bestsellers') r = r.filter(function (p) { return Number(p.sales_count) > 0; }).sort(function (a, b) { return b.sales_count - a.sales_count; });
          else r = r.filter(function (p) { return p.categories && p.categories.slug === cat; });
        }
        var q = params.get('q');
        if (q) {
          var needle = q.toLowerCase();
          r = r.filter(function (p) {
            return [p.name, p.short_description, p.brand].some(function (v) { return String(v || '').toLowerCase().indexOf(needle) >= 0; });
          });
        }
        if (params.get('minPrice')) r = r.filter(function (p) { return Number(p.price) >= Number(params.get('minPrice')); });
        if (params.get('maxPrice')) r = r.filter(function (p) { return Number(p.price) <= Number(params.get('maxPrice')); });
        if (params.get('sort') === 'price_asc') r.sort(function (a, b) { return a.price - b.price; });
        else if (params.get('sort') === 'price_desc') r.sort(function (a, b) { return b.price - a.price; });
        else if (params.get('sort') === 'sales') r.sort(function (a, b) { return (b.sales_count || 0) - (a.sales_count || 0); });
        if (params.get('inStock') === '1') r = r.filter(function (p) {
          return (p.product_variants || []).some(function (v) { return Number(v.stock) > 0; });
        });
        return ok(r);
      });
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var u = url.split('?')[0];
    if (u.indexOf('/api/') !== 0 && u.indexOf('./api/') !== 0) return orig(input, init);
    var key = u.replace(/^\.\//, '/');
    if (method !== 'GET') {
      return Promise.resolve(new Response(JSON.stringify({ error: 'النسخة الثابتة للعرض فقط ولا تدعم الحفظ' }), { status: 405, headers: { 'Content-Type': 'application/json' } }));
    }
    var params = new URL(url, location.href).searchParams;
    var task;
    if (key === '/api/products') task = products(params);
    else if (key === '/api/storefront') task = storefront();
    else if (key === '/api/categories') task = sb('categories', '?is_active=eq.true&order=sort_order').then(ok);
    else if (key === '/api/reviews') task = sb('reviews', '?is_approved=eq.true&order=created_at.desc&limit=200').then(ok);
    else task = Promise.resolve(ok([]));
    return task.catch(function () { return local(key); });
  };
})();
