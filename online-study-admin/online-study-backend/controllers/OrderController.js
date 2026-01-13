const Order = require('../models/Order');
const User = require('../models/User');
const Course = require('../models/Course');

// 生成订单号
const generateOrderNo = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD${timestamp}${random}`;
};

// 获取订单列表
exports.getOrderList = async (req, res, next) => {
  try {
    const { page = 1, pageSize = 10, orderNo, status, startTime, endTime } = req.query;
    
    // 构建查询条件
    const query = {};
    
    if (orderNo) {
      query.orderNo = { $regex: orderNo, $options: 'i' };
    }
    
    if (status && status !== '') {
      query.status = parseInt(status);
    }
    
    if (startTime && endTime) {
      query.createTime = {
        $gte: new Date(startTime),
        $lte: new Date(endTime)
      };
    } else if (startTime) {
      query.createTime = { $gte: new Date(startTime) };
    } else if (endTime) {
      query.createTime = { $lte: new Date(endTime) };
    }
    
    // 获取总条数
    const total = await Order.countDocuments(query);
    
    // 获取订单列表
    const list = await Order.find(query)
      .skip((page - 1) * pageSize)
      .limit(parseInt(pageSize))
      .sort({ createTime: -1 })
      .populate('userId', 'username')
      .populate('courseId', 'title');
    
    // 格式化返回数据
    const formattedList = list.map(order => ({
      id: order._id,
      orderNo: order.orderNo,
      userId: order.userId._id,
      userName: order.userId.username,
      courseId: order.courseId._id,
      courseTitle: order.courseId.title,
      price: order.price,
      status: order.status,
      createTime: order.createTime,
      payTime: order.payTime
    }));
    
    res.json({
      code: 20000,
      data: {
        total,
        list: formattedList
      }
    });
  } catch (err) {
    next(err);
  }
};

// 获取订单详情
exports.getOrderDetail = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const order = await Order.findById(id)
      .populate('userId', 'username')
      .populate('courseId', 'title');
    
    if (!order) {
      return res.status(404).json({
        code: 404,
        message: '订单不存在'
      });
    }
    
    // 格式化返回数据
    const formattedOrder = {
      id: order._id,
      orderNo: order.orderNo,
      userId: order.userId._id,
      userName: order.userId.username,
      courseId: order.courseId._id,
      courseTitle: order.courseId.title,
      price: order.price,
      status: order.status,
      createTime: order.createTime,
      payTime: order.payTime
    };
    
    res.json({
      code: 20000,
      data: formattedOrder
    });
  } catch (err) {
    next(err);
  }
};

// 更新订单状态
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // 验证状态值
    if (![1, 2, 3, 4].includes(parseInt(status))) {
      return res.status(400).json({
        code: 40000,
        message: '状态值只能是1、2、3或4'
      });
    }
    
    // 构建更新数据
    const updateData = {
      status: parseInt(status),
      updateTime: Date.now()
    };
    
    // 如果状态为已支付，设置支付时间
    if (status === 2) {
      updateData.payTime = Date.now();
    }
    
    const order = await Order.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!order) {
      return res.status(404).json({
        code: 404,
        message: '订单不存在'
      });
    }
    
    res.json({
      code: 20000,
      message: '更新成功'
    });
  } catch (err) {
    next(err);
  }
};
