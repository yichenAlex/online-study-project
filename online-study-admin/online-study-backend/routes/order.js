const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const auth = require('../middlewares/auth');

// 获取订单列表
router.get('/list', auth, OrderController.getOrderList);

// 获取订单详情
router.get('/detail/:id', auth, OrderController.getOrderDetail);

// 更新订单状态
router.put('/status/:id', auth, OrderController.updateOrderStatus);

module.exports = router;
