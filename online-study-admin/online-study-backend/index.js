const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const config = require('./config');
const connectDB = require('./db');
const errorHandler = require('./middlewares/errorHandler');

// 导入路由
const userRoutes = require('./routes/user');
const courseRoutes = require('./routes/course');
const orderRoutes = require('./routes/order');
const statisticsRoutes = require('./routes/statistics');
const tableRoutes = require('./routes/table');
// 导入API v1路由
const apiV1Routes = require('./routes/api/v1/index');

// 创建Express应用
const app = express();

// 连接数据库
connectDB();

// 配置中间件
app.use(cors()); // 允许跨域请求
app.use(bodyParser.json()); // 解析JSON请求体
app.use(bodyParser.urlencoded({ extended: true })); // 解析URL编码的请求体

// 静态文件服务（用于上传的封面图片等）
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 注册路由
app.use('/vue-admin-template/user', userRoutes);
app.use('/vue-admin-template/course', courseRoutes);
app.use('/vue-admin-template/order', orderRoutes);
app.use('/vue-admin-template/statistics', statisticsRoutes);
app.use('/vue-admin-template/table', tableRoutes);
// 注册API v1路由（用于小程序）
app.use('/api/v1', apiV1Routes);

// 错误处理中间件
app.use(errorHandler);

// 启动服务器
app.listen(config.port, () => {
  console.log(`Server is running on http://localhost:${config.port}`);
});
