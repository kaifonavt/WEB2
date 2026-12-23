const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const groupController = require('../controllers/groupController');
const apiController = require('../controllers/apiController');

router.get('/expenses', expenseController.getAllExpenses);
router.get('/expenses/:id', expenseController.getExpenseById);
router.post('/expenses', expenseController.createExpense);
router.put('/expenses/:id', expenseController.updateExpense);
router.delete('/expenses/:id', expenseController.deleteExpense);

router.get('/groups', groupController.getAllGroups);
router.get('/info', apiController.getInfo);
router.get('/external', apiController.getExternal);

module.exports = router;