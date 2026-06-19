const { contactController, getContact, deleteContacts } = require('../Controllers/contactController');
const { createEventController, getEventController, deleteEventController, updateEventController } = require('../Controllers/eventController');

const router = require('express').Router();


router.post('/',createEventController);
router.get("/",getEventController);
router.delete("/:id",deleteEventController);
router.put("/:id",updateEventController);





module.exports = router;