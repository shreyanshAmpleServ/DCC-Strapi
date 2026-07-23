'use strict';

/**
 *  category controller
 */
const { createCoreController } = require('@strapi/strapi').factories;
const { buildTree } = require('./build-tree');

module.exports = createCoreController('api::category.category', ({ strapi }) => ({
    buildTree,
}));
