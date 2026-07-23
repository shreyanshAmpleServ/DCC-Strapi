exports.buildTree = async (ctx)  => {
    try {
        let response = await strapi.documents('api::category.category').findMany({
            populate: ['parent', 'article']
            // populate: ['parent', 'article', 'article.blocks', 'article.cover']
            // populate: {
            //     "parent": true,
            //     "article": {
            //         populate: {
            //             cover: true,
            //             blocks: {
            //                 populate: "*"
            //             }
            //         }
            //     },

            // }
        });
          
        //   ctx.body = response; return;
        ctx.body = build(response);
    } catch (err) {
        ctx.throw(500, err);
    }
}

function build(flatArray) {
    const map = new Map();
    const roots = [];
  
    // First, initialize each item with a `children` array and store in map
    flatArray.forEach(item => {
        map.set(item.id, { ...item, children: [] });
    });

    // Now, build the hierarchy
    flatArray.forEach(item => {
        const {parent, ...data} =  map.get(item.id);

        if (item.parent && map.has(item.parent.id)) {
            map.get(item.parent.id).children.push(data);
        } else {
            roots.push(data);
        }
    });

    sortBuildTreeByOrder(roots);
    
    return roots;
}

/**
 * Sort entire build tree by order value
 * TODO: Optimize this operation.
 */
function sortBuildTreeByOrder(roots) {
    roots.sort((root1, root2) =>  {
        return root1.order - root2.order;
    });

    roots.forEach(root => {
        if(root.children.length) {
            sortBuildTreeByOrder(root.children);
        }
    });
}