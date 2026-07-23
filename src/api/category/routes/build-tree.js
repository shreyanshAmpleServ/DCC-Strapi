module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/categories/build-tree',
      handler: 'api::category.category.buildTree',
      config: {
        policies: [],
        middlewares: [],
      },
    }
  ],
};