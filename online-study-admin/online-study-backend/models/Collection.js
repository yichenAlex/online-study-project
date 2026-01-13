const mongoose = require('mongoose');

const CollectionSchema = new mongoose.Schema({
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
  createTime: {
    type: Date,
    default: Date.now
  }
});

// 创建复合索引，确保用户对同一课程只能收藏一次
CollectionSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Collection', CollectionSchema);