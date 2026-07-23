'use strict';

/**
 * free-quote service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::free-quote.free-quote');
