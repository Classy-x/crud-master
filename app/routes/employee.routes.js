const employee = require("../controllers/employee.controller");
const authenticate = require("../middleware/auth.middleware");
const authorize = require("../middleware/autharize.middleware");
module.exports = (app) => {
  app.get("/employees", authenticate, authorize(['Employee','Admin']), employee.getEmployees);
  app.post("/employees",authenticate, authorize(['Employee','Admin']), employee.createEmployees)
  app.put("/employees/:id",authenticate, authorize(['Employee','Admin']), employee.updateEmployees)
  app.delete("/employees/:id",authenticate,authorize(['Admin']),employee.deleteEmployees)
  app.get("/employees/:id",authenticate, authorize(['Employee','Admin']), employee.getEmployeeById)
};