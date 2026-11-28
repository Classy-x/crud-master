const orderController = require("../controllers/order.controller");
module.exports = (app)=>{
    app.post('/orders',orderController.createOrder)
}