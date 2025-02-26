const multer  = require('multer')
//
const chat_storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './private/data/docs/chat-docs/');
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
})



//
const chat_upload_docs = multer({ storage: chat_storage });


module.exports = {
    chat_upload_docs
}