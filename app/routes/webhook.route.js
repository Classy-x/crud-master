const webhookController = require("../controllers/webhook.controller");

module.exports = (app) => {
  app.post("/webhooks/payment",webhookController.paymentWebhook);
};