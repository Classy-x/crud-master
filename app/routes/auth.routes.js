const authController = require("../controllers/auth.controller");
module.exports = (app)=>{
    app.post('/user', authController.register);
    app.post('/login', authController.login);
}