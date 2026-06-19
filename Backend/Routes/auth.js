const express = require("express");
const router = express.Router();

const User = require("./../Models/User.Model");
const { signupController, loginController } = require("../Controllers/authController");


router.post("/signup",signupController)
router.post("/login", loginController)


module.exports = router