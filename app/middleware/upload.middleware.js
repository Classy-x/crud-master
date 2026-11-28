const multer = require("multer");
const path = require("path");
const uploadPath = path.join(__dirname, "../uploads");
const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, uploadPath);
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }

});

const upload = multer({
    storage: storage
});

module.exports = upload;