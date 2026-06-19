const { createGalleryController, getGalleryController, deleteGalleryController, updateGalleryController } = require('../Controllers/galleryController');

const router = require('express').Router();


router.post('/',createGalleryController);
router.get("/",getGalleryController);
router.delete("/:id",deleteGalleryController);
router.put("/:id",updateGalleryController);





module.exports = router;