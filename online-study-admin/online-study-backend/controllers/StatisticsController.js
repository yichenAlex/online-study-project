const User = require('../models/User');
const Course = require('../models/Course');
const Order = require('../models/Order');
const LearningRecord = require('../models/LearningRecord');

// 计算时间范围
const getDateRange = (dateRange) => {
  const today = new Date();
  let days = 7; // 默认近7天
  
  if (dateRange === '30') {
    days = 30;
  } else if (dateRange === '90') {
    days = 90;
  }
  
  const startDate = new Date();
  startDate.setDate(today.getDate() - days);
  startDate.setHours(0, 0, 0, 0);
  
  return { startDate, endDate: today };
};

// 获取学习数据统计
exports.getLearningStatistics = async (req, res, next) => {
  try {
    const { dateRange = '7' } = req.query;
    const { startDate, endDate } = getDateRange(dateRange);
    
    // 获取总用户数
    const totalUsers = await User.countDocuments();
    
    // 获取总课程数
    const totalCourses = await Course.countDocuments();
    
    // 获取总学习人数（去重）
    const totalEnrollments = await LearningRecord.distinct('userId').countDocuments();
    
    // 获取总学习时长
    const learningRecord = await LearningRecord.aggregate([
      { $group: { _id: null, totalHours: { $sum: '$learningHours' } } }
    ]);
    const totalLearningHours = learningRecord.length > 0 ? learningRecord[0].totalHours : 0;
    
    // 生成日期数组
    const dates = [];
    const users = [];
    const hours = [];
    
    const days = parseInt(dateRange);
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      
      const dateStr = date.toISOString().split('T')[0];
      dates.push(dateStr);
      
      // 统计当天注册用户数
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);
      
      const dailyUsers = await User.countDocuments({
        createTime: { $gte: date, $lt: nextDate }
      });
      users.push(dailyUsers);
      
      // 统计当天学习时长
      const dailyLearningHours = await LearningRecord.aggregate([
        { $match: { updateTime: { $gte: date, $lt: nextDate } } },
        { $group: { _id: null, total: { $sum: '$learningHours' } } }
      ]);
      hours.push(dailyLearningHours.length > 0 ? dailyLearningHours[0].total : 0);
    }
    
    res.json({
      code: 20000,
      data: {
        totalUsers,
        totalCourses,
        totalEnrollments,
        totalLearningHours,
        chartData: {
          dates,
          users,
          hours
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// 获取销售数据统计
exports.getSalesStatistics = async (req, res, next) => {
  try {
    const { dateRange = '7' } = req.query;
    const { startDate, endDate } = getDateRange(dateRange);
    
    // 获取总订单数
    const totalOrders = await Order.countDocuments({
      status: { $in: [2, 4] }, // 已支付和已完成的订单
      payTime: { $gte: startDate, $lte: endDate }
    });
    
    // 获取总销售额
    const salesData = await Order.aggregate([
      { $match: { status: { $in: [2, 4] }, payTime: { $gte: startDate, $lte: endDate } } },
      { $group: { _id: null, totalRevenue: { $sum: '$price' } } }
    ]);
    const totalRevenue = salesData.length > 0 ? salesData[0].totalRevenue : 0;
    
    // 计算平均客单价
    const averageOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // 计算转化率（付费用户数/总用户数）
    const totalUsers = await User.countDocuments();
    const paidUsers = await Order.distinct('userId', {
      status: { $in: [2, 4] },
      payTime: { $gte: startDate, $lte: endDate }
    }).countDocuments();
    const conversionRate = totalUsers > 0 ? ((paidUsers / totalUsers) * 100).toFixed(2) + '%' : '0.00%';
    
    // 生成日期数组
    const dates = [];
    const orders = [];
    const revenue = [];
    
    const days = parseInt(dateRange);
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      
      const dateStr = date.toISOString().split('T')[0];
      dates.push(dateStr);
      
      // 统计当天订单数
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);
      
      const dailyOrders = await Order.countDocuments({
        status: { $in: [2, 4] },
        payTime: { $gte: date, $lt: nextDate }
      });
      orders.push(dailyOrders);
      
      // 统计当天销售额
      const dailyRevenue = await Order.aggregate([
        { $match: { status: { $in: [2, 4] }, payTime: { $gte: date, $lt: nextDate } } },
        { $group: { _id: null, total: { $sum: '$price' } } }
      ]);
      revenue.push(dailyRevenue.length > 0 ? dailyRevenue[0].total : 0);
    }
    
    res.json({
      code: 20000,
      data: {
        totalOrders,
        totalRevenue,
        averageOrder,
        conversionRate,
        chartData: {
          dates,
          orders,
          revenue
        }
      }
    });
  } catch (err) {
    next(err);
  }
};
