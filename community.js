// Посилання на спільноту для сторінок сайту. Заповнює власник, коли створить
// групи; поки рядок порожній, пункт на сторінці схований. Ті самі адреси —
// у lib/utils/community_links.dart (застосунок).
(function () {
  var links = {
    ua: '', // Telegram-група українською
    en: ''  // англомовне місце
  };
  document.querySelectorAll('[data-community]').forEach(function (el) {
    var url = links[el.getAttribute('data-community')];
    if (!url) return;
    el.querySelector('a').href = url;
    el.hidden = false;
  });
})();
