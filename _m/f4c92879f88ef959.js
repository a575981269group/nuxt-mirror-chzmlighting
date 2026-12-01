
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-P9QVKHMH8B', { send_page_view: false });
  (function () {
    var KEY = 'chzm_lead_form';
    function ev(name, params) { try { gtag('event', name, params || {}); } catch (e) {} }
    // Quote / contact forms: remember which form was submitted, report the lead once Shopify confirms it (?contact_posted=true)
    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (f && f.action && f.action.indexOf('/contact') !== -1) {
        try { sessionStorage.setItem(KEY, JSON.stringify({ id: f.id || 'contact', page: location.pathname })); } catch (x) {}
      }
    }, true);
    if (/[?&]contact_posted=true/.test(location.search)) {
      var info = null;
      try { info = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (x) {}
      if (info) ev('generate_lead', { lead_type: 'quote_form', form_id: info.id, form_page: info.page });
    }
    // WhatsApp: direct links and the chat widget (opens wa.me / api.whatsapp.com via window.open)
    var isWa = function (u) { return /(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)|^whatsapp:/i.test(u || ''); };
    var lastWa = 0;
    function waLead(u) { var now = Date.now(); if (now - lastWa < 2000) return; lastWa = now; ev('generate_lead', { lead_type: 'whatsapp', link_url: u, form_page: location.pathname, transport_type: 'beacon' }); }
    var _open = window.open;
    window.open = function (u) { if (isWa(String(u))) waLead(String(u)); return _open.apply(window, arguments); };
    // Mobile: the chat widget navigates the page itself (location.href = wa.me/...)
    if (window.navigation && navigation.addEventListener) {
      navigation.addEventListener('navigate', function (e) { try { if (isWa(e.destination.url)) waLead(e.destination.url); } catch (x) {} });
    }
    document.addEventListener('click', function (e) {
      var path = e.composedPath ? e.composedPath() : [e.target];
      for (var i = 0; i < path.length; i++) {
        var a = path[i];
        if (!a || !a.getAttribute) continue;
        var h = a.getAttribute('href') || '';
        if (isWa(h)) { waLead(h); return; }
        // WhatsApp chat app (MooseDesk) corner button: on mobile it navigates straight to WhatsApp
        if (a.classList && (a.classList.contains('wa-corner-button-container') || a.classList.contains('wa-preview-corner-button-container') || a.classList.contains('wa-chat-button-wrapper'))) { waLead('whatsapp-widget'); return; }
        if (/\.pdf(\?|$)/i.test(h)) {
          ev('file_download', { file_name: h.split('/').pop().split('?')[0], link_url: h, form_page: location.pathname });
          return;
        }
      }
    }, true);
  })();
