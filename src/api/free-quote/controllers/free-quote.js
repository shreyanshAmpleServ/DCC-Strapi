'use strict';

/**
 * free-quote controller
 */
const { createCoreController } = require('@strapi/strapi').factories;

const { getSchema } = require('./schema');

module.exports = createCoreController('api::free-quote.free-quote', ({ strapi }) => ({
    getSchema,
}));