const cron = require("node-cron");
const client = require("../config/db.config");

cron.schedule("*/10 * * * * *", async () => {
  try {
    const result = await client.query(
      "SELECT COUNT(*) AS total FROM employees"
    );

    console.log("Total employees:", result.rows[0].total);

  } catch (error) {
    console.error("Cron job error:", error);
  }
});
// */10 * * * * *
//   │
//   └── every 10 seconds

// 0 * * * * *
// │
// └── every hour

// 0 9 * * *
// │ │
// │ └── 9 AM
// └──── minute 0

// 0 0 * * *
// │ │
// │ └── midnight
// └──── minute 0

app.get('/products', async (req, res) => {
  try {

    // 1. Check Redis cache
    const cached = await client.get('products');

    if (cached) {
      console.log('From Redis');

      return res.json(JSON.parse(cached));
    }

    // 2. Cache miss → get data from PostgreSQL
    const result = await pool.query(
      'SELECT * FROM products'
    );

    // 3. Store DB response in Redis for 60 seconds
    await client.setEx(
      'products',
      60,
      JSON.stringify(result.rows)
    );

    console.log('From PostgreSQL');

    // 4. Return response
    res.json(result.rows);

  } catch (error) {

    res.status(500).json({
      message: 'Error'
    });

  }
});
