// Nuxt 3 rebuild of https://www.chzmlighting.com/ — mirrored markup, stylesheets and assets.
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },
  nitro: { preset: 'node-server' },
  app: {
    head: {
      title: "CHZM Lighting — LED & Solar Lighting Manufacturer | OEM/ODM Wholesale",
      htmlAttrs: { lang: 'en', class: "js" },
      bodyAttrs: { class: "gradient"},
      link: [
    { rel: 'stylesheet', href: '/chzmlighting/assets/0003-base.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0053-component-cart-items.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0055-component-predictive-search.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0001-css2' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0006-otsb-style.min.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0004-smi-base.min.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0002-order-button.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0058-component-list-menu.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0056-component-search.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0054-component-menu-drawer.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0057-component-cart-notification.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0060-component-price.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0059-component-mega-menu.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0007-chzm-landing.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/0015-primy-form-driver.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/inline-1.css' },
    { rel: 'stylesheet', href: '/chzmlighting/assets/fonts-extra.css' },
      ],
    },
  },
})
