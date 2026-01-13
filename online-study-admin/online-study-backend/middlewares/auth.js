const jwt = require('jsonwebtoken');
const config = require('../config');

module.exports = (req, res, next) => {
  // 从请求头获取token
  const token = req.header('Authorization') && req.header('Authorization').replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({
      code: 50008,
      message: '无效token'
    });
  }

  try {
    // 验证token
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        code: 50014,
        message: 'token过期'
      });
    }
    return res.status(401).json({
      code: 50008,
      message: '无效token'
    });
  }
};
