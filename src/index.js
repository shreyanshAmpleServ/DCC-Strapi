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
