-- 在线学习平台数据库初始化脚本

-- 创建数据库
CREATE DATABASE IF NOT EXISTS online_study CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE online_study;

-- 创建用户表
CREATE TABLE IF NOT EXISTS `user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码（加密存储）',
  `openid` varchar(100) DEFAULT NULL COMMENT '微信openid（小程序端）',
  `nickname` varchar(50) DEFAULT NULL COMMENT '昵称',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像URL',
  `email` varchar(100) DEFAULT NULL COMMENT '邮箱',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号',
  `gender` tinyint DEFAULT NULL COMMENT '性别（0：未知，1：男，2：女）',
  `grade` varchar(20) DEFAULT NULL COMMENT '年级（小程序端）',
  `school` varchar(100) DEFAULT NULL COMMENT '学校（小程序端）',
  `role` varchar(20) NOT NULL DEFAULT 'student' COMMENT '角色（admin, teacher, student）',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态（1-启用，0-禁用）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `openid` (`openid`),
  KEY `idx_phone` (`phone`),
  KEY `idx_role` (`role`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 创建学科表
CREATE TABLE IF NOT EXISTS `subject` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '学科ID',
  `name` varchar(50) NOT NULL COMMENT '学科名称',
  `icon` varchar(255) DEFAULT NULL COMMENT '学科图标',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='学科表';

-- 创建课程表
CREATE TABLE IF NOT EXISTS `course` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '课程ID',
  `title` varchar(100) NOT NULL COMMENT '课程标题',
  `cover` varchar(255) NOT NULL COMMENT '封面图片URL',
  `grade` varchar(20) DEFAULT NULL COMMENT '年级',
  `subject_id` bigint DEFAULT NULL COMMENT '学科ID',
  `type` varchar(20) NOT NULL COMMENT '课程类型（video, audio, live）',
  `price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '价格',
  `t_price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '原价',
  `teacher` varchar(50) NOT NULL COMMENT '讲师',
  `students` int NOT NULL DEFAULT '0' COMMENT '学习人数',
  `lessons` int NOT NULL DEFAULT '0' COMMENT '课时数',
  `rating` decimal(3,2) NOT NULL DEFAULT '0.00' COMMENT '评分',
  `description` text COMMENT '课程描述',
  `intro` text COMMENT '课程介绍（富文本）',
  `teacher_id` bigint DEFAULT NULL COMMENT '教师ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  KEY `idx_subject_id` (`subject_id`),
  KEY `idx_grade` (`grade`),
  KEY `idx_type` (`type`),
  KEY `idx_price` (`price`),
  KEY `idx_students` (`students`),
  KEY `idx_teacher_id` (`teacher_id`),
  CONSTRAINT `fk_course_subject` FOREIGN KEY (`subject_id`) REFERENCES `subject` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='课程表';

-- 创建章节表
CREATE TABLE IF NOT EXISTS `chapter` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '章节ID',
  `course_id` bigint NOT NULL COMMENT '课程ID',
  `title` varchar(100) NOT NULL COMMENT '章节标题',
  `sort` int NOT NULL DEFAULT '0' COMMENT '排序',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  KEY `idx_course_id` (`course_id`),
  KEY `idx_sort` (`sort`),
  CONSTRAINT `fk_chapter_course` FOREIGN KEY (`course_id`) REFERENCES `course` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='章节表';

-- 创建课时表
CREATE TABLE IF NOT EXISTS `lesson` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '课时ID',
  `chapter_id` bigint NOT NULL COMMENT '章节ID',
  `title` varchar(100) NOT NULL COMMENT '课时标题',
  `duration` varchar(20) DEFAULT NULL COMMENT '时长（如：15:30）',
  `video_url` varchar(255) DEFAULT NULL COMMENT '视频URL',
  `sort` int NOT NULL DEFAULT '0' COMMENT '排序',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  KEY `idx_chapter_id` (`chapter_id`),
  KEY `idx_sort` (`sort`),
  CONSTRAINT `fk_lesson_chapter` FOREIGN KEY (`chapter_id`) REFERENCES `chapter` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='课时表';

-- 创建订单表
CREATE TABLE IF NOT EXISTS `order` (
  `id` varchar(32) NOT NULL COMMENT '订单号',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `course_id` bigint NOT NULL COMMENT '课程ID',
  `price` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '支付金额',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态（1-待支付，2-已支付，3-已取消，4-已完成）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `pay_time` datetime DEFAULT NULL COMMENT '支付时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted` tinyint NOT NULL DEFAULT '0' COMMENT '逻辑删除（1-已删除，0-未删除）',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_course_id` (`course_id`),
  KEY `idx_status` (`status`),
  KEY `idx_create_time` (`create_time`),
  CONSTRAINT `fk_order_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_order_course` FOREIGN KEY (`course_id`) REFERENCES `course` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单表';

-- 初始化学科数据
INSERT INTO `subject` (`name`, `icon`) VALUES
('语文', 'https://example.com/subject/chinese.png'),
('数学', 'https://example.com/subject/math.png'),
('英语', 'https://example.com/subject/english.png'),
('物理', 'https://example.com/subject/physics.png'),
('化学', 'https://example.com/subject/chemistry.png'),
('生物', 'https://example.com/subject/biology.png'),
('历史', 'https://example.com/subject/history.png'),
('地理', 'https://example.com/subject/geography.png'),
('政治', 'https://example.com/subject/politics.png');

-- 初始化管理员用户
INSERT INTO `user` (`username`, `password`, `nickname`, `role`) VALUES
('admin', 'admin123', '管理员', 'admin');
