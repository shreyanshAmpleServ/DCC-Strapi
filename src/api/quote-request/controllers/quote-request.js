'use strict';

/**
 * quote-request controller
 */
const { createCoreController } = require('@strapi/strapi').factories;

const { getSchema } = require('./schema');

module.exports = createCoreController('api::quote-request.quote-request', ({ strapi }) => ({
    getSchema,
}));
