module.exports = {
  routes: [
    {
     method: 'POST',
     path: '/cloud-service-enquiry/verify-email/otp',
     handler: 'custom-email-service.cloudEnquiry',
     config: {
       policies: [],
       middlewares: [],
     },
    },
  ],
};