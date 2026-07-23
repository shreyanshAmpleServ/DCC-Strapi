'use strict';

module.exports = {  
    async afterCreate(event) {
        const { result } = event;

        if (!!event.params.data.documentId) {
            return;
        }

        result.contact = 'https://www.doubleclick.co.tz/contact';
        result.brand_name = 'Double Click';
        result.expired = 10;

        const payload = {
            smtp: {
                server: process.env.SMTP_HOST,
                email: process.env.EMAIL_AS_USERNAME,
                password: process.env.SMTP_PASSWORD,
                port: process.env.SMTP_PORT,
            },
            from: process.env.EMAIL_FROM,
        }; 

        // Send email for admin for informing new enquiry added.  
        try {
            const htmlTemplate = await strapi
                .service('api::custom-email-service.custom-email-service')
                .reqQuoteHTMLTemplate(result); 

            const informer = await fetch(process.env.EXTERNAL_EMAIL_SERVICE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${process.env.EXTERNAL_EMAIL_SERVICE_TOKEN}`,
                },
                body: JSON.stringify({
                    ...payload,
                    ...{
                        html: htmlTemplate,
                        to: ['sales@doubleclick.co.tz'],
                        // to: ['manish.kumar2@ampleserv.com'],
                        subject: 'New Request Quote Submition',
                        text: 'New Request Quote Submition',
                        cc: null,
                        bcc: null,
                    }}),
            });

            const informerText = await informer.text(); 
        } catch (error) {
            strapi.log.error('Request Quote Informer : Failed', error);
        } 
    },
};