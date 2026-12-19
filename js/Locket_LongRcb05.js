// ========= ID ========= //
// Locket: Gold + Filter Pack
// @longrcb05
// ========= Phần cố định ========= //

var userAgent = $request.headers["User-Agent"] || $request.headers["user-agent"];
var responseData = JSON.parse($response.body);

responseData.Attention =
    "Chúc mừng bạn! Vui lòng không sử dụng chúng dưới mục đích thương mại!";

var FAR_FUTURE = "9999-04-23T10:10:14Z";
var PAST = "2005-04-23T10:10:14Z";

function makeSub(productId, amount, currency) {
    return {
        auto_resume_date: null,
        display_name: productId,
        is_sandbox: true,
        ownership_type: "PURCHASED",
        billing_issues_detected_at: null,
        management_url: "https://apps.apple.com/account/subscriptions",
        period_type: "normal",
        price: {
            amount: amount,
            currency: currency
        },
        expires_date: FAR_FUTURE,
        grace_period_expires_date: null,
        refunded_at: null,
        unsubscribe_detected_at: null,
        original_purchase_date: PAST,
        purchase_date: PAST,
        store: "app_store",
        store_transaction_id: "2000001108724193"
    };
}

function makeEnt(productId) {
    return {
        grace_period_expires_date: null,
        purchase_date: PAST,
        product_identifier: productId,
        expires_date: FAR_FUTURE
    };
}

responseData.subscriber = responseData.subscriber || {};
var subscriber = responseData.subscriber;
subscriber.subscriptions = subscriber.subscriptions || {};
subscriber.entitlements = subscriber.entitlements || {};

var goldProduct = "locket_1600_1y";
subscriber.subscriptions[goldProduct] = makeSub(goldProduct, 399000, "VND");
subscriber.entitlements.Gold = makeEnt(goldProduct);

var pack20Product = "com.locket.Locket.FilterPack_20Photos_500";
subscriber.subscriptions[pack20Product] = makeSub(pack20Product, 0, "VND");
subscriber.entitlements.effect_pack_20 = makeEnt(pack20Product);

$done({ body: JSON.stringify(responseData) });