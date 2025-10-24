const express = require('express');
const router = express.Router();

const {createAccount, allAccounts, getById, updateAccount, deleteAccount} = require('../controllers/accountcontroller.js');

const validate = require('../middleware/validate.js');
const authMiddleware = require('../middleware/authMiddleware.js');
const {createAccountValidate} = require('../validations/accountvalidation.js');

router.get("/", authMiddleware, allAccounts);
router.post("/", authMiddleware, validate(createAccountValidate), createAccount);
router.get("/:id", getById);
router.put("/:id", updateAccount);
router.delete("/:id", deleteAccount);

module.exports = router;