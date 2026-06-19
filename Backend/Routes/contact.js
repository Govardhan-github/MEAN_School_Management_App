const { contactController, getContact, deleteContacts } = require('../Controllers/contactController');

const router = require('express').Router();
const authenticateJWT = require("./../middleware/auth.middleware")

router.post('/',authenticateJWT,contactController);
router.get("/",authenticateJWT,getContact);
router.delete("/:id",deleteContacts);
// router.put("/",updateContact)




module.exports = router;