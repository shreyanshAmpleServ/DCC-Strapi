module.exports = {
    routes: [
        {
        method: 'GET',
        path: '/free-quote/schema',
        handler: 'api::free-quote.free-quote.getSchema',
        config: {
            policies: [],
            middlewares: [],
        },
        }
    ],
};