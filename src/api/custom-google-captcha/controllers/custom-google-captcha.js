'use strict';

module.exports = {
  async verify(ctx) {
    let request = ctx.request.body;

    // console.log("type", typeof request);
    // request = JSON.parse(request);

    // console.log("type2", typeof request);

    console.log("Token",  request.token);
    try {
      const isVerified = await strapi.service('api::custom-google-captcha.custom-google-captcha')
        .isVerify(request?.token);

        ctx.send({
          is_verified: isVerified, 
        });
    } catch (err) {
      ctx.badRequest(err.message);
    }
  },

  async testConnectivity() {
    const urls = [
      'https://www.google.com',
      'https://www.google.com/recaptcha/api/siteverify',
    ];
  
    for (const url of urls) {
      console.log(`\nTesting: ${url}`);
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);
  
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);
  
        console.log(`✅ Success — Status: ${res.status}`);
      } catch (err) {
        console.error(`❌ Failed — ${err.message}`);
        if (err.cause) console.error(`   Cause: ${err.cause.message}`);
      }
    }
  }
  
};