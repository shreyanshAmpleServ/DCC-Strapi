let quoteRequest = require('../content-types/quote-request/schema.json');

let personalDeatils =  require('../../../components/shared/personal-quote-request-detail.json');

exports.getSchema = async (ctx)  => {
    try {  
        quoteRequest.attributes['personalDeatils'] = { ...quoteRequest.attributes['personalDeatils'], ...personalDeatils };

        ctx.body = quoteRequest;
    } catch (err) {
        ctx.throw(500, err);
    }
}