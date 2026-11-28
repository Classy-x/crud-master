const pool = require("../config/db.config");

exports.createOrder = async (req, res) => {
  try {
    const { customer_name, amount } = req.body;

    const result = await pool.query(
      `INSERT INTO orders (customer_name, amount)
       VALUES ($1, $2)
       RETURNING *`,
      [customer_name, amount]
    );

    res.status(201).json({
      message: "Order created successfully",
      order: result.rows[0]
    });

  } catch (error) {
    console.error("Create order error:", error);

    res.status(500).json({
      message: "Failed to create order"
    });
  }
};