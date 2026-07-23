let schema = require('../content-types/free-quote/schema.json');

exports.getSchema = async (ctx)  => {
    try {  
        ctx.body = schema;
    } catch (err) {
        ctx.throw(500, err);
    }
}