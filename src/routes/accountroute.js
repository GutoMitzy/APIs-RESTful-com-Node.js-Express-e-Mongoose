const express = require('express');
const router = express.Router();
const {createAccount, allAccounts, getById, updateAccount, deleteAccount} = require('../controllers/accountcontroller.js');

router.get("/", allAccounts);
router.post("/", createAccount);
router.get("/:id", getById);
router.put("/:id", updateAccount);
router.delete("/:id", deleteAccount);

module.exports = router;