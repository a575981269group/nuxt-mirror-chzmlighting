// Shopify injects exactly one classic <script> (schema "javascript": "wa.js"). This
// loader finds its own URL and import()s the ESM entry from the same CDN directory.
// Copied verbatim into dist/wa.js by vite.config.mjs — keep it plain ES5 + import().
(function () {
  var script = document.currentScript;
  var src = script && script.src;

  // Speed-optimizer apps re-inject scripts inline, so currentScript may have no src.
  if (!src) {
    var scripts = document.scripts;
    for (var i = 0; i < scripts.length; i++) {
      if (/\/wa\.js(\?|$)/.test(scripts[i].src || "")) {
        src = scripts[i].src;
        break;
      }
    }
  }

  if (!src) {
    console.error("[MooseWA] cannot locate wa.js URL; widget not loaded.");
    return;
  }

  // Strip the file name: ".../assets/wa.js" → ".../assets/"
  var base = src.replace(/[^/]*$/, "");
  // Dynamic import() works in a classic script; load the app from the same CDN folder.
  import(/* @vite-ignore */ base + "wa-app.js").catch(function (err) {
    console.error("[MooseWA] widget failed to load:", err);
  });
})();
