'use strict';

/**
 * global-entity service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::global-entity.global-entity');
