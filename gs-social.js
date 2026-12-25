/* GAZA STORE — Official social links section (scoped, non-invasive) */
(function () {
  'use strict';

  var LINKS = [
    {
      key: 'facebook',
      name: 'Facebook',
      label: 'فيسبوك',
      url: 'https://www.facebook.com/share/1EVSiPZH2k/',
      brand: '#1877F2',
      glow: 'rgba(24, 119, 242, .45)'
    },
    {
      key: 'instagram',
      name: 'Instagram',
      label: 'إنستغرام',
      url: 'https://www.instagram.com/gaza_store_1?dmpr=YW5rdjczcm93ZGZm',
      brand: '#E1306C',
      glow: 'rgba(225, 48, 108, .45)'
    },
    {
      key: 'tiktok',
      name: 'TikTok',
      label: 'تيك توك',
      url: 'https://www.tiktok.com/@gaza_store_',
      brand: '#FE2C55',
      glow: 'rgba(37, 244, 238, .38)'
    },
    {
      key: 'wa1',
      name: 'WhatsApp — المجموعة الأولى',
      label: 'واتساب',
      tag: 'المجموعة الأولى',
      groupNum: '١',
      url: 'https://chat.whatsapp.com/J0meSDb8AzfDmj2Yn3R6Ym?s=cl&p=i&iam=2',
      brand: '#25D366',
      glow: 'rgba(37, 211, 102, .42)',
      group: true
    },
    {
      key: 'wa2',
      name: 'WhatsApp — المجموعة الثانية',
      label: 'واتساب',
      tag: 'المجموعة الثانية',
      groupNum: '٢',
      url: 'https://chat.whatsapp.com/J0meSDb8AzfDmj2Yn3R6Ym?s=qt&p=i&iam=2',
      brand: '#25D366',
      glow: 'rgba(37, 211, 102, .42)',
      group: true
    }
  ];

  /* Official brand glyphs (Simple Icons, CC0; trademarks belong to their owners) */
  var PATHS = {
    facebook: 'M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z',
    instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z'
  };

  var uid = 0;
  function icon(item) {
    var id = 'gs-ig-grad-' + (++uid);
    if (item.key === 'instagram') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#F58529"/><stop offset="35%" stop-color="#DD2A7B"/>' +
        '<stop offset="70%" stop-color="#8134AF"/><stop offset="100%" stop-color="#515BD4"/>' +
        '</linearGradient></defs><path fill="url(#' + id + ')" d="' + PATHS.instagram + '"/></svg>';
    }
    if (item.key === 'tiktok') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
        '<path transform="translate(-1.1,0)" fill="#25F4EE" opacity=".85" d="' + PATHS.tiktok + '"/>' +
        '<path transform="translate(1.1,0)" fill="#FE2C55" opacity=".85" d="' + PATHS.tiktok + '"/>' +
        '<path fill="#F7EEDC" d="' + PATHS.tiktok + '"/></svg>';
    }
    var key = item.key === 'facebook' ? 'facebook' : 'whatsapp';
    return '<svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      '<path fill="' + item.brand + '" d="' + PATHS[key] + '"/></svg>';
  }

  function itemHTML(item, i, compact) {
    var cls = 'gs-social__item' + (item.group ? ' gs-social__item--group' : '');
    var style = '--i:' + i + ';--brand:' + item.brand + ';--brand-glow:' + item.glow + ';';
    var extra = item.group ? ' data-group-num="' + item.groupNum + '"' : '';
    var label = compact ? '' :
      '<span class="gs-social__tag">' + (item.tag || item.label) + '</span>' +
      '<span class="gs-social__label">' + item.label + '</span>';
    return '<a class="' + cls + '" style="' + style + '"' + extra +
      ' href="' + item.url + '" target="_blank" rel="noopener noreferrer"' +
      ' aria-label="' + item.name + '" title="' + item.name + '">' +
      '<span class="gs-social__icon">' + icon(item) + '</span>' + label + '</a>';
  }

  function listHTML(compact) {
    return '<div class="gs-social__list">' +
      LINKS.map(function (item, i) { return itemHTML(item, i, compact); }).join('') +
      '</div>';
  }

  function sectionHTML() {
    return '<section class="gs-social gs-social--section" data-gs-social="home" aria-labelledby="gs-social-home-title">' +
      '<div class="gs-social__panel">' +
      '<div class="gs-social__head"><div>' +
      '<span class="gs-social__eyebrow">GAZA STORE</span>' +
      '<h2 class="gs-social__title" id="gs-social-home-title">تابعينا على منصاتنا الرسمية</h2>' +
      '<p class="gs-social__desc">كوني على تواصل مع جديد العروض والاختيارات، وانضمي إلى مجموعات مجتمع غزة ستور.</p>' +
      '</div><span class="gs-social__note">مجموعات واتساب مخصصة للمجتمع وليست خدمة عملاء</span></div>' +
      listHTML(false) +
      '</div></section>';
  }

  function footerHTML() {
    return '<div class="gs-social gs-social--footer" data-gs-social="footer">' +
      '<span class="gs-social__footer-text">تابعينا</span>' + listHTML(true) + '</div>';
  }

  function contactHTML() {
    return '<section class="gs-social gs-social--contact" data-gs-social="contact" aria-labelledby="gs-social-contact-title">' +
      '<div class="gs-social__panel">' +
      '<div class="gs-social__head"><div>' +
      '<span class="gs-social__eyebrow">GAZA STORE</span>' +
      '<h2 class="gs-social__title" id="gs-social-contact-title">روابطنا الرسمية</h2>' +
      '<p class="gs-social__desc">تابعي جديد العروض والاختيارات عبر منصاتنا، وانضمي إلى مجموعات مجتمع غزة ستور.</p>' +
      '</div><span class="gs-social__note">مجموعات واتساب مخصصة للمجتمع وليست خدمة عملاء</span></div>' +
      listHTML(false) +
      '</div></section>';
  }

  var io = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      }, { threshold: .12 })
    : null;

  function reveal(container) {
    var items = Array.prototype.slice.call(container.querySelectorAll('.gs-social__item'));
    if (!io) { items.forEach(function (el) { el.classList.add('is-visible'); }); return; }
    items.forEach(function (el) { io.observe(el); });
  }

  function insertAfter(node, html) {
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    var el = wrap.firstElementChild;
    node.parentNode.insertBefore(el, node.nextSibling);
    reveal(el);
  }

  function syncFooter() {
    var footer = document.querySelector('footer');
    if (!footer || footer.querySelector('[data-gs-social="footer"]')) return;
    var inner = footer.querySelector(':scope > div.relative');
    if (!inner) return;
    var bar = inner.querySelector(':scope > div.mt-10');
    var wrap = document.createElement('div');
    wrap.innerHTML = footerHTML();
    var el = wrap.firstElementChild;
    if (bar) inner.insertBefore(el, bar); else inner.appendChild(el);
    reveal(el);
  }

  function syncHome() {
    if (document.querySelector('[data-gs-social="home"]')) return;
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section'));
    var anchor = sections.find(function (s) { return s.textContent.indexOf('كوني قريبة منا') !== -1; });
    if (!anchor) return;
    insertAfter(anchor, sectionHTML());
  }

  function syncContact() {
    if (document.querySelector('[data-gs-social="contact"]')) return;
    var h2 = Array.prototype.slice.call(document.querySelectorAll('main h2'))
      .find(function (x) { return x.textContent.trim() === 'روابطنا الرسمية'; });
    if (!h2 || !h2.parentElement) return;
    var card = h2.parentElement;
    var grid = card.parentElement;
    card.style.display = 'none';
    var wrap = document.createElement('div');
    wrap.innerHTML = contactHTML();
    var el = wrap.firstElementChild;
    (grid && grid.parentNode ? grid : card).parentNode.insertBefore(el, (grid || card).nextSibling);
    reveal(el);
  }

  function sync() {
    syncFooter();
    var hash = location.hash || '';
    if (hash === '' || hash === '#' || hash === '#/' || hash === '#/index.html') syncHome();
    if (hash.indexOf('#/contact') === 0) syncContact();
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; sync(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
  window.addEventListener('hashchange', schedule);
  var observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true });
})();
