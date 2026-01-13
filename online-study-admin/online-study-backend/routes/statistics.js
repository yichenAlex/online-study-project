const express = require('express');
const router = express.Router();
const StatisticsController = require('../controllers/StatisticsController');
const auth = require('../middlewares/auth');

// 获取学习数据统计
router.get('/learning', auth, StatisticsController.getLearningStatistics);

// 获取销售数据统计
router.get('/sales', auth, StatisticsController.getSalesStatistics);

module.exports = router;
