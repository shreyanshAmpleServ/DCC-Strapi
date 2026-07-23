module.exports = ({ env }) => ({
  email: {
    config: {
      provider: env('EMAIL_PROVIDER'),
      providerOptions: {
        // Send mailer
        host: env('SMTP_HOST'),
        port: env('SMTP_PORT'),
        auth: {
          user: env('EMAIL_AS_USERNAME'),
          pass: env('SMTP_PASSWORD'),
        },

        // Brevo
        apiKey: env('EMAIL_API_KEY'),
      },
      settings: {
        defaultFrom: env('EMAIL_AS_USERNAME'),
        defaultSenderEmail: env('EMAIL_AS_USERNAME'),
        defaultReplyTo: env('EMAIL_AS_USERNAME'),
        defaultSenderName: env('SENDER_NAME'), 
      },
    }
  }
});
