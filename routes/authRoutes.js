const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

router.get("/register", authController.getRegister);

router.post("/register", authController.registerUser);

router.get("/login", (req, res) => {
    res.send("Login Page");
});

module.exports = router;