module.exports = {
    routes: [
        {
        method: 'GET',
        path: '/quote-request/schema',
        handler: 'api::quote-request.quote-request.getSchema',
        config: {
            policies: [],
            middlewares: [],
        },
        }
    ],
};