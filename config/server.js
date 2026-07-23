module.exports = ({ env }) => ({
  url: env('PROXY_SLUG_OR_URL', null),
  proxy: env('IS_PROXIED', false),
  host: env('HOST', 'localhost'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
