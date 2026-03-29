const authController = require("../controllers/authController");
const express = require("express");
const router = express.Router();
const { validateRegister} = require("../middleware/validationMiddleware");

router.post("/register",validateRegister,authController.register);
router.post("/login",authController.login);

module.exports = router;