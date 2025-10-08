const express = require('express');
const {register, login, profile, refresh} = require('../controllers/authController.js');
const authMiddleware = require('../middleware/authMiddleware.js');
const validate = require('../middleware/validate.js');
const {registerValidate, loginValidate} = require('../validations/authvalidation.js');
const userValidate = require('../middleware/userValidate.js');
const router = express.Router();

router.post('/register', validate(registerValidate), userValidate, register);
router.post('/login', validate(loginValidate), login);
router.post("/profile", authMiddleware, profile);
router.post('/refresh', refresh);

module.exports = router;