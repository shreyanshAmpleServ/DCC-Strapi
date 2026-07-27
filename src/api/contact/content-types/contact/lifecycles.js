'use strict';

module.exports = {
    async afterCreate(event) {
        const { result } = event;

        if (!!event.params.data.documentId) {
            return;
        }

        result.contact = 'https://www.doubleclick.co.tz/contact';
        result.brand_name = 'Double Click';

        const payload = {
            smtp: {
                server: process.env.SMTP_HOST,
                email: process.env.EMAIL_AS_USERNAME,
                password: process.env.SMTP_PASSWORD,
                port: process.env.SMTP_PORT,
            },
            from: process.env.EMAIL_FROM,
        };

        try {
            // 1. Send Acknowledgment Email to the User
            const ackHtmlTemplate = await strapi
                .service('api::custom-email-service.custom-email-service')
                .contactAckHTMLTemplate(result);

            const userEmail = await fetch(process.env.EXTERNAL_EMAIL_SERVICE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${process.env.EXTERNAL_EMAIL_SERVICE_TOKEN}`,
                },
                body: JSON.stringify({
                    ...payload,
                    ...{
                        html: ackHtmlTemplate,
                        to: [result.email.trim()],
                        subject: 'Thank you for contacting Double Click',
                        text: 'Thank you for contacting Double Click',
                        cc: null,
                        bcc: null,
                    }
                }),
            });
            await userEmail.text();
        } catch (error) {
            strapi.log.error('Contact Acknowledgment Email: Failed', error);
        }

        try {
            // 2. Send Informer Email to the Sales Team
            const htmlTemplate = await strapi
                .service('api::custom-email-service.custom-email-service')
                .contactHTMLTemplate(result);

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
                        subject: 'New Contact Form Submission',
                        text: 'New Contact Form Submission',
                        cc: null,
                        bcc: null,
                    }
                }),
            });
            await informer.text();
        } catch (error) {
            strapi.log.error('Contact Informer Email: Failed', error);
        }
    },
};
