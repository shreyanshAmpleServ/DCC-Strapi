'use strict';


module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }) {
    
    strapi.db.lifecycles.subscribe({
      models: ['api::quote-request.quote-request'],
      afterCreate: async (event) => {
        const { result } = event;

        let prepareHtmlTemplate = `
          <h2>Hello Team,</h2>
          <p>You have received a new quote request.</p>
      
          <p><strong>Name:</strong> ${result?.name} </p>
          <p><strong>Email:</strong> ${result?.email} </p>
          <p><strong>Phone:</strong> ${result?.phone} </p>
          <p><strong>Service Requested:</strong> ${result?.service} </p>
          <p><strong>Message:</strong><br>${result?.message} </p>
        `;

        let payload = {
          email: result.email,
          name: result.name,
          subject: "New Quote Request from Dcc Website",
          text: 'This is test',
          is_html: true,
          html: prepareHtmlTemplate,
        }

        await strapi.service('api::custom-email-service.custom-email-service').send(payload);
      },
    });

    strapi.db.lifecycles.subscribe({
      models: ['api::cloud-service-enquiry.cloud-service-enquiry'],
      beforeCreate: async (event) => {
        const otp = Math.floor(100000 + Math.random() * 900000);

        const expired_time = 10; // minutes
    
        event.params.data.otp = otp;
        event.params.data.otp_expires_at = new Date(
          Date.now() + expired_time * 60 * 1000
        );
      },

      afterCreate: async (event) => {
        const { result } = event;  

        try { 
            result.contact = 'https://www.doubleclick.co.tz/contact';
            result.brand_name = 'Double Click';
            result.expired = 10;

            let prepareHtmlTemplate =  await strapi.service('api::custom-email-service.custom-email-service')
              .otpTemplate(result);

            // let payload = {
            //   email: result.email,
            //   name: result.name, 
            //   doc: result.name, 
            //   subject: "Your OTP Code for Email Verification", 
            //   html: prepareHtmlTemplate,
            // }

            let payload = {
              "smtp": {
                  "server": process.env.SMTP_HOST,
                 "email": process.env.EMAIL_AS_USERNAME,
                  "password": process.env.SMTP_PASSWORD,
                  "port": process.env.SMTP_PORT
              },
              "from": process.env.EMAIL_FROM,
                "to": [
                  result.email.trim()
                ],
                "cc": null,
                "bcc": null,
                "subject": "Your OTP Code for Email Verification",
                "text": `Otp is ${result.otp}`,
                "html": prepareHtmlTemplate
            }

            const response = await fetch(process.env.EXTERNAL_EMAIL_SERVICE_URL, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${process.env.EXTERNAL_EMAIL_SERVICE_TOKEN}`,
              },
              body: JSON.stringify(payload),
            }); 


            // console.log(payload,process.env.EXTERNAL_EMAIL_SERVICE_URL, process.env.EXTERNAL_EMAIL_SERVICE_TOKEN);

            // console.log("Status:", response.status);
            // console.log("Status Text:", response.statusText);
        
            const rawResponse = await response.text();
            console.log("Raw Response:", rawResponse);
            // const responseData = await response.json(); 
            // strapi.log.info('Email API response:', responseData);
        } catch (error) {
          strapi.log.error('External email API failed:', error.message);
        }  
      },
    });
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/*{ strapi }*/) {},
};
