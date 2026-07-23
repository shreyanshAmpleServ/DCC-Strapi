'use strict';

module.exports = { 
  async cloudEnquiry(ctx) {
    const payload = ctx.request.body; 
    console.log('paylods', payload);
    return await this.send(ctx, {
      documentId: payload.document_id,
      otp: payload.otp,
      table: 'api::cloud-service-enquiry.cloud-service-enquiry',
    });
  },

  async send(ctx, { documentId, otp, table }) { 
    try { 


      if (!documentId || !otp) {
        return ctx.badRequest('documentId and otp are required');
      }

      // Fetch record by documentId
      const record = await strapi
        .documents(table)
        .findOne({
          documentId: documentId,
          status: 'published',
          fields: ['otp', 'otp_expires_at'],
        }); 

      if (!record) {
        return ctx.notFound('Record not found');
      }

      console.log('record---------------', record);

      // Verify OTP
      if (String(record.otp) !== String(otp)) {
        return ctx.badRequest('Invalid OTP');
      }

      // Verify expiry
      const now = new Date();
      const expiry = new Date(record.otp_expires_at);

      if (now > expiry) {
        return ctx.badRequest('OTP has expired');
      }

      // Update verified status
      const updatedRecord = await strapi
        .documents(table)
        .update({
          documentId,
          data: {
            is_verified: true,
            email_verified_at: new Date(),
            otp: null,
            otp_expires_at: null,
          },
          status: 'published',
        });

      return ctx.send({
        success: true,
        message: 'OTP verified successfully',
        data: {
          documentId: record.documentId,
          verified: true,
        },
      });
    } catch (err) {
      ctx.badRequest(err.message);
    }
  },
};