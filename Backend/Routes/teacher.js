const { createTeacherController, getTeacherController, deleteTeacherController, updateTeacherController } = require("../Controllers/teacherController");

const router = require("express").Router();



router.post("/",createTeacherController);
router.get("/",getTeacherController);
router.delete("/:id",deleteTeacherController);
router.put("/:id",updateTeacherController)


module.exports = router;