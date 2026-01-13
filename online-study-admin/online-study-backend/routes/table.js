const express = require('express');
const router = express.Router();
const TableController = require('../controllers/TableController');
const auth = require('../middlewares/auth');

// 获取表格数据
router.get('/list', auth, TableController.getTableList);

module.exports = router;
