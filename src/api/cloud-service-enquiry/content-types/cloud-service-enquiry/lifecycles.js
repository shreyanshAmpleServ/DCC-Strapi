'use strict';

module.exports = {
    async beforeCreate(event) {

        if (!!event.params.data.documentId) {
            return;
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        const expired_time = 10;

        event.params.data.otp = otp;
        event.params.data.otp_expires_at = new Date(
            Date.now() + expired_time * 60 * 1000
        );
    },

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

        try {
            const prepareHtmlTemplate = await strapi
                .service('api::custom-email-service.custom-email-service')
                .otpTemplate(result); 

            // Send email for otp verification    
            const response = await fetch(process.env.EXTERNAL_EMAIL_SERVICE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${process.env.EXTERNAL_EMAIL_SERVICE_TOKEN}`,
                },
                body: JSON.stringify({
                    ...payload,
                    ...{
                        to: [result.email.trim()],
                        cc: null,
                        bcc: null,
                        subject: 'Your OTP Code for Email Verification',
                        text: `Otp is ${result.otp}`,
                        html: prepareHtmlTemplate,
                    },
                }),
            });

            const rawResponse = await response.text();
        } catch (error) {
            strapi.log.error('Cloud Service Enquiry (OTP verification): Failed', error.message);
        }

        // Send email for admin for informing new enquiry added.  
        try {
            const cloudEnquiryInformerTemplate = await strapi
                .service('api::custom-email-service.custom-email-service')
                .cloudEnquiryInformerTemplate(result); 

            const informer = await fetch(process.env.EXTERNAL_EMAIL_SERVICE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${process.env.EXTERNAL_EMAIL_SERVICE_TOKEN}`,
                },
                body: JSON.stringify({
                    ...payload,
                    ...{
                        html: cloudEnquiryInformerTemplate,
                        to: ['sales@doubleclick.co.tz'],
                        subject: 'New Cloud Service Enquiry Received',
                        text: 'New Cloud Service Enquiry Received',
                        cc: null,
                        bcc: null,
                    }}),
            });

            const informerText = await informer.text(); 
        } catch (error) {
            strapi.log.error('Cloud Service Enquiry, Informer: Failed', error);
        } 
    },
};