const { body, validationResult } = require('express-validator');

// 用户登录验证
exports.loginValidator = [
  body('username').notEmpty().withMessage('用户名不能为空'),
  body('password').notEmpty().withMessage('密码不能为空')
];

// 用户注册验证
exports.registerValidator = [
  body('username').notEmpty().withMessage('用户名不能为空').isLength({ min: 3, max: 20 }).withMessage('用户名长度必须在3-20个字符之间'),
  body('password').notEmpty().withMessage('密码不能为空').isLength({ min: 6 }).withMessage('密码长度不能少于6个字符'),
  body('email').notEmpty().withMessage('邮箱不能为空').isEmail().withMessage('邮箱格式不正确'),
  body('phone').notEmpty().withMessage('手机号不能为空').isMobilePhone('zh-CN').withMessage('手机号格式不正确')
];

// 课程验证
exports.courseValidator = [
  body('title').notEmpty().withMessage('课程标题不能为空'),
  body('teacher').notEmpty().withMessage('讲师不能为空'),
  body('type').notEmpty().withMessage('课程类型不能为空').isIn(['video', 'audio', 'media']).withMessage('课程类型只能是video、audio或media'),
  body('price').notEmpty().withMessage('价格不能为空').isNumeric().withMessage('价格必须是数字'),
  body('cover').notEmpty().withMessage('封面图片不能为空'),
  body('description').notEmpty().withMessage('课程描述不能为空')
];

// 订单验证
exports.orderValidator = [
  body('courseId').notEmpty().withMessage('课程ID不能为空'),
  body('price').notEmpty().withMessage('价格不能为空').isNumeric().withMessage('价格必须是数字')
];

// 验证结果处理
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      code: 40000,
      message: errors.array()[0].msg
    });
  }
  next();
};
