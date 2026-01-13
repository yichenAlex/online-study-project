const express = require('express');
const router = express.Router();

// 导入子路由
const userRoutes = require('./user');
const homeRoutes = require('./home');
const courseRoutes = require('./course');
// 待实现的路由，暂时注释
// const learnRoutes = require('./learn');
// const orderRoutes = require('./order');
// const collectionRoutes = require('./collection');
// const searchRoutes = require('./search');
// const profileRoutes = require('./profile');

// 注册子路由
router.use('/user', userRoutes);
router.use('/home', homeRoutes);
router.use('/courses', courseRoutes);
// 待实现的路由，暂时注释
// router.use('/learn', learnRoutes);
// router.use('/orders', orderRoutes);
// router.use('/collections', collectionRoutes);
// router.use('/search', searchRoutes);
// router.use('/profile', profileRoutes);

module.exports = router;
