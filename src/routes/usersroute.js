const express = require('express');
const router = express.Router();
const {createUser, getUsers, getById, updateUser, deleteUser} = require('../controllers/usercontroller.js');
const userValidate = require('../middleware/userValidate.js');

const authMiddleware = require('../middleware/authMiddleware.js');

router.get("/", authMiddleware, getUsers);
router.post("/", userValidate, createUser);
router.get("/:id", getById);
router.put("/:id", userValidate, updateUser);
router.delete("/:id", deleteUser);

module.exports = router;