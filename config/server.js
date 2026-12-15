// module.exports = ({ env }) => ({
//   url: env('PROXY_SLUG_OR_URL', null),
//   proxy: env('IS_PROXIED', false),
//   host: env('HOST', 'localhost'),
//   port: env.int('PORT', 1337),
//   app: {
//     keys: env.array('APP_KEYS'),
//   },
//   webhooks: {
//     populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
//   },
// });


module.exports = ({ env }) => ({
  host: env("HOST", "0.0.0.0"),
  port: env.int("PORT", 1338),

  // Public URL through IIS
  url: env('PROXY_SLUG_OR_URL', null),
  // url: env("PROXY_SLUG_OR_URL", "https://strapi_dccsite.dcctz.com/dcc-website"),

  // Tell Strapi it's behind a reverse proxy
  proxy: true,

  app: {
    keys: env.array("APP_KEYS"),
  },

  webhooks: {
    populateRelations: env.bool("WEBHOOKS_POPULATE_RELATIONS", false),
  },
});