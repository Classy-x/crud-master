const pool = require("../config/db.config");

exports.paymentWebhook = async (req, res) => {
  try {
    const event = req.body;

    console.log("Payment webhook received:");
    console.log(event);

    if (event.event === "payment.success") {

      await pool.query(
        `UPDATE orders
        SET status = 'PAID'
        WHERE id = $1`,
        [event.orderId]
      );

      console.log(
        `Order ${event.orderId} marked as PAID`
      );
    }

    res.status(200).json({
      message: "Webhook processed successfully"
    });

  } catch (error) {
    console.error("Webhook error:", error);

    res.status(500).json({
      message: "Webhook processing failed"
    });
  }
};