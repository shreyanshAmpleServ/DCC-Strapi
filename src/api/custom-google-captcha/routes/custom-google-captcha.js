module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/google/recaptcha/verify',
      handler: 'custom-google-captcha.verify',
      config: {
        policies: [],
        middlewares: [
          async (ctx, next) => {
            ctx.set('Access-Control-Allow-Origin', '*');
            ctx.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            ctx.set(
              'Access-Control-Allow-Headers',
              'Content-Type, Authorization, Origin, Accept'
            );

            // handle preflight request
            if (ctx.method === 'OPTIONS') {
              ctx.status = 204;
              return;
            }

            await next();
          },
        ],
      },
    },
    {
      method: 'GET',
      path: '/testConnectivity',
      handler: 'custom-google-captcha.testConnectivity',
      config: {
        policies: [],
        middlewares: [
          // async (ctx, next) => {
          //   ctx.set('Access-Control-Allow-Origin', '*');
          //   ctx.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
          //   ctx.set(
          //     'Access-Control-Allow-Headers',
          //     'Content-Type, Authorization, Origin, Accept'
          //   );

          //   // handle preflight request
          //   if (ctx.method === 'OPTIONS') {
          //     ctx.status = 204;
          //     return;
          //   }

          //   await next();
          // },
        ],
      },
    },
  ],
}; 