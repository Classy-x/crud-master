// const express = require("express");
// const cors = require("cors");

// const app = express();

// var corsOptions = {
//   origin: "http://localhost:8081"
// };

// app.use(cors(corsOptions));

// // parse requests of content-type - application/json
// app.use(express.json());

// // parse requests of content-type - application/x-www-form-urlencoded
// app.use(express.urlencoded({ extended: true }));

// const db = require("./app/models");
// db.sequelize.sync() .then(() => { console.log("Synced db."); }) .catch((err) => { console.error("Failed to sync db:"); console.error(err); });

// // // drop the table if it already exists
// // db.sequelize.sync({ force: true }).then(() => {
// //   console.log("Drop and re-sync db.");
// // });

// // simple route
// app.get("/", (req, res) => {
//   res.json({ message: "Welcome to bezkoder application." });
// });

// require("./app/routes/turorial.routes")(app);


// // set port, listen for requests
// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}.`);
// });


const express = require("express");
require("./app/config/db.config");
// require("./app/jobs/employee-report");
// const rateLimit = require("express-rate-limit");
const logger = require("./app/middleware/logger.middleware");
// const auther = require("./app/middleware/auth.middleware");
const app = express();
app.use(logger)
// app.use(auther)
app.use(express.json());

// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100,                 // 100 requests
//   message: {
//     message: "Too many requests, please try again later"
//   }
// });
// app.use(limiter)
require("./app/routes/employee.routes")(app);
require("./app/routes/auth.routes")(app);
require("./app/routes/upload.route")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/webhook.route")(app);
// app.use((err,req,res,next)=>{
//   res.status(500).json({
//     message:"Internal server error"
//   })
// })
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
