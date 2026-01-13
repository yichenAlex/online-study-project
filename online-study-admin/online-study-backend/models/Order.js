const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  orderNo: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: Number,
    default: 1, // 1-待支付，2-已支付，3-已取消，4-已完成
    enum: [1, 2, 3, 4]
  },
  createTime: {
    type: Date,
    default: Date.now
  },
  payTime: {
    type: Date
  },
  updateTime: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', OrderSchema);
