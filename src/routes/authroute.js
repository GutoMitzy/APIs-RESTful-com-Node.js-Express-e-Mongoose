const express = require('express');
const {register, login, profile, refresh} = require('../controllers/authController.js');
const authMiddleware = require('../middleware/authMiddleware.js');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post("/profile", authMiddleware, profile);
router.post('/refresh', refresh);

module.exports = router;