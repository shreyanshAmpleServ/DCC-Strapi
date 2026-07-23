'use strict';

const axios = require("axios");

module.exports = () => ({
  /**
   * This service only work for checkbox google captcha.
   */
  // async isVerify(token) {
  //   console.log("IS verify method executed...........");
  //   try {
  //       // Verify Google captcha
  //       const secretKey = process.env.GOOGLE_RECAPTCHA_SECRET_KEY;

  //       console.log('secret', secretKey);

  //       const googleResponse = await axios.post(process.env.GOOGLE_RECAPTCHA_URL,
  //         {},
  //         {
  //           params: {
  //             secret: secretKey,
  //             response: token,
  //           },

  //           timeout: 10000
  //         }
  //       );

  //       const result = googleResponse.data;

  //       console.log("Google Recaptcha RESPONSE:", result);
  //       if (! result.success) {
  //         return false;
  //       }

  //       return true;
  //   } catch (error) {
  //     console.log("Google Recaptcha ERROR:" , error);

  //     return false;
  //   }
  // },

  async isVerify(token) {
    try {

      console.log("I am new functionality....");
      const projectId = process.env.GOOGLE_RECAPTCHA_SECRET_PROJECT_ID;
      const apiKey = process.env.GOOGLE_RECAPTCHA_API_KEY;
      const siteKey = process.env.GOOGLE_RECAPTCHA_SITE_KEY;
  
      const url = `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`;

      console.log('Request Body',{
        event: {
          token: token,
          expectedAction: "action",
          siteKey: siteKey,
        },
      });
  
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event: {
            token: token,
            expectedAction: "action",
            siteKey: siteKey,
          },
        }),
      });
  
      const result = await response.json();
  
      console.log('captcha response:', result);

      if (!result?.tokenProperties?.valid) {
        return false;
      }

      return true; 
    } catch (error) {
      console.log("Google Recaptcha ERROR:" , error);

      return false;
    }
  },
});