(function () {
  "use strict";
  if (window.MooseWaButton) return;

  // Strip everything except digits from a phone number.
  function cleanPhone(phone) {
    return String(phone || "").replace(/\D/g, "");
  }

  // Build a wa.me deep link with a pre-filled (URL-encoded) message.
  function buildWaLink(phone, text) {
    var digits = cleanPhone(phone);
    var query = "?text=" + encodeURIComponent(text || "");
    return digits ? "https://wa.me/" + digits + query : "https://wa.me/" + query;
  }

  // Replace {var} placeholders in a template. Unknown/omitted vars are removed.
  function renderTemplate(template, vars) {
    vars = vars || {};
    return String(template || "")
      .replace(/\{(\w+)\}/g, function (match, name) {
        return name in vars && vars[name] != null ? String(vars[name]) : "";
      })
      .trim();
  }

  // Basic Shopify money formatter (mirrors Shopify.formatMoney patterns).
  function formatMoney(cents, format) {
    var value = (Number(cents || 0) / 100).toFixed(2);
    var fmt = format || "${{amount}}";
    function withComma(v) {
      var parts = v.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return parts.join(".");
    }
    var noDecimals = String(Math.round(Number(cents || 0) / 100));
    return fmt.replace(/\{\{\s*(\w+)\s*\}\}/g, function (match, token) {
      switch (token) {
        case "amount":
          return withComma(value);
        case "amount_no_decimals":
          return withComma(noDecimals);
        case "amount_with_comma_separator":
          return value.replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        case "amount_no_decimals_with_comma_separator":
          return noDecimals.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        default:
          return withComma(value);
      }
    });
  }

  // Fetch the current cart via the Ajax Cart API (works on every theme).
  function readCart() {
    var root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || "/";
    return fetch(root + "cart.js", { headers: { Accept: "application/json" } }).then(function (
      response
    ) {
      return response.json();
    });
  }

  /**
   * Build a Shopify cart permalink from the current cart: /cart/{variantId}:{qty},...
   * Anyone who opens it gets those items pre-loaded into THEIR OWN cart session
   * (it is a "cart recipe", not the customer's live cart).
   */
  function buildCartPermalink(cart) {
    if (!cart || !cart.items || !cart.items.length) return "";
    var parts = cart.items.filter(Boolean).map(function (item) {
      return item.variant_id + ":" + item.quantity;
    });
    if (!parts.length) return "";
    return window.location.origin + "/cart/" + parts.join(",");
  }

  // Bind a click handler to matching buttons, guarding against double-bind.
  function bindButtons(selector, handler, root) {
    var nodes = (root || document).querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].dataset.waBound === "1") continue;
      nodes[i].dataset.waBound = "1";
      nodes[i].addEventListener("click", handler);
    }
  }

  window.MooseWaButton = {
    cleanPhone: cleanPhone,
    buildWaLink: buildWaLink,
    renderTemplate: renderTemplate,
    formatMoney: formatMoney,
    readCart: readCart,
    buildCartPermalink: buildCartPermalink,
    bindButtons: bindButtons
  };
})();
