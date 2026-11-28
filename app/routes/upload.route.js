const uploadCotroller = require('../controllers/upload.controller')
const upload = require('../middleware/upload.middleware')
module.exports =  (app)=>{
    app.post('/upload', upload.single("file"), uploadCotroller.uploadFile)
}