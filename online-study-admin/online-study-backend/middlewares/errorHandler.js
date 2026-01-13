module.exports = (err, req, res, next) => {
  console.error(err.stack);

  // 默认错误响应
  let statusCode = 500;
  let errorCode = 50000;
  let message = '服务器错误';

  // 根据错误类型设置不同的错误码和消息
  if (err.name === 'ValidationError') {
    statusCode = 400;
    errorCode = 40000;
    message = '参数验证失败: ' + Object.values(err.errors).map(error => error.message).join(', ');
  } else if (err.name === 'CastError') {
    statusCode = 400;
    errorCode = 40000;
    message = '无效的ID格式';
  } else if (err.name === 'MongoError' && err.code === 11000) {
    statusCode = 400;
    errorCode = 40000;
    message = '该记录已存在';
  } else if (err.code) {
    // 自定义错误
    statusCode = err.statusCode || 500;
    errorCode = err.code;
    message = err.message || '服务器错误';
  }

  res.status(statusCode).json({
    code: errorCode,
    message: message
  });
};
