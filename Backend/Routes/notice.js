const { contactController, getContact, deleteContacts } = require('../Controllers/contactController');
const { createNoticeController, getNoticeController, deleteNoticeController, updateNoticeController } = require('../Controllers/noticeController');

const router = require('express').Router();


router.post('/',createNoticeController);
router.get("/",getNoticeController);
router.delete("/:id",deleteNoticeController);
router.put("/:id",updateNoticeController);





module.exports = router;