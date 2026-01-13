# 中小学在线教育小程序 API 文档

## 1. 项目概述

本API文档描述了中小学在线教育小程序的后端接口设计，涵盖了用户管理、课程管理、订单管理、收藏管理等核心功能模块。

## 2. 基础信息

### 2.1 接口前缀
所有接口统一前缀：`/api/v1`

### 2.2 响应格式

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

### 2.3 错误码说明

| 错误码 | 描述 |
|-------|------|
| 400 | 请求参数错误 |
| 401 | 未授权，请登录 |
| 403 | 拒绝访问 |
| 404 | 请求的资源不存在 |
| 500 | 服务器内部错误 |

## 3. 接口列表

### 3.1 用户管理

#### 3.1.1 用户登录

**接口地址**：`/user/login`
**请求方式**：`POST`
**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| username | String | 是 | 用户名或手机号 |
| password | String | 是 | 密码 |

**响应数据**：

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 1,
      "username": "student123",
      "nickname": "学生用户",
      "avatar": "/static/default-avatar.png",
      "phone": "138****1234",
      "gender": 0,
      "grade": "七年级",
      "school": "示范中学",
      "role": "普通会员"
    }
  }
}
```

#### 3.1.2 微信登录

**接口地址**：`/user/wechat-login`
**请求方式**：`POST`
**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| code | String | 是 | 微信登录临时凭证 |

**响应数据**：

```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 1,
      "openid": "oXZvL5t7...",
      "nickname": "微信用户",
      "avatar": "https://thirdwx.qlogo.cn/...",
      "gender": 1
    }
  }
}
```

#### 3.1.3 获取用户信息

**接口地址**：`/user/info`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "username": "student123",
    "nickname": "学生用户",
    "avatar": "/static/default-avatar.png",
    "phone": "138****1234",
    "gender": 0,
    "grade": "七年级",
    "school": "示范中学",
    "role": "普通会员"
  }
}
```

#### 3.1.4 更新用户信息

**接口地址**：`/user/update`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| nickname | String | 否 | 昵称 |
| avatar | String | 否 | 头像URL |
| gender | Integer | 否 | 性别（0：未知，1：男，2：女） |
| grade | String | 否 | 年级 |
| school | String | 否 | 学校 |

**响应数据**：

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    "id": 1,
    "nickname": "新昵称",
    "avatar": "/static/new-avatar.png",
    "gender": 1,
    "grade": "八年级",
    "school": "实验中学"
  }
}
```

#### 3.1.5 退出登录

**接口地址**：`/user/logout`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**响应数据**：

```json
{
  "code": 200,
  "message": "退出成功",
  "data": {}
}
```

### 3.2 首页相关

#### 3.2.1 获取轮播图列表

**接口地址**：`/home/banners`
**请求方式**：`GET`

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    {
      "id": 1,
      "src": "https://example.com/banner1.png",
      "url": "/pages/course/detail?id=1"
    },
    {
      "id": 2,
      "src": "https://example.com/banner2.png",
      "url": "/pages/course/category?type=recommend"
    }
  ]
}
```

#### 3.2.2 获取导航菜单列表

**接口地址**：`/home/nav-icons`
**请求方式**：`GET`

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    {
      "id": 1,
      "icon": "course.png",
      "text": "全部课程",
      "path": "/pages/course/category"
    },
    {
      "id": 2,
      "icon": "pt.png",
      "text": "精品课程",
      "path": "/pages/course/category?type=recommend"
    },
    {
      "id": 3,
      "icon": "column.png",
      "text": "直播课堂",
      "path": "/pages/course/category?type=live"
    },
    {
      "id": 4,
      "icon": "test.png",
      "text": "在线测试",
      "path": "/pages/exam/index"
    }
  ]
}
```

#### 3.2.3 获取推荐课程列表

**接口地址**：`/home/recommended-courses`
**请求方式**：`GET`

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    {
      "id": 1,
      "title": "小学数学基础课程",
      "cover": "https://example.com/cover1.png",
      "price": "99.00",
      "t_price": "199.00",
      "type": "video",
      "students": 1234
    },
    {
      "id": 2,
      "title": "初中英语语法精讲",
      "cover": "https://example.com/cover2.png",
      "price": "129.00",
      "t_price": "258.00",
      "type": "video",
      "students": 892
    }
  ]
}
```

#### 3.2.4 获取热门课程列表

**接口地址**：`/home/hot-courses`
**请求方式**：`GET`

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    {
      "id": 5,
      "title": "小升初数学冲刺",
      "cover": "https://example.com/cover5.png",
      "price": "199.00",
      "t_price": "398.00",
      "type": "video",
      "students": 2341
    },
    {
      "id": 6,
      "title": "中考化学总复习",
      "cover": "https://example.com/cover6.png",
      "price": "259.00",
      "t_price": "518.00",
      "type": "video",
      "students": 1567
    }
  ]
}
```

#### 3.2.5 获取学科分类列表

**接口地址**：`/home/subjects`
**请求方式**：`GET`

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    { "id": 1, "name": "语文", "icon": "https://example.com/c1.png" },
    { "id": 2, "name": "数学", "icon": "https://example.com/c2.png" },
    { "id": 3, "name": "英语", "icon": "https://example.com/c3.png" },
    { "id": 4, "name": "物理", "icon": "https://example.com/c4.png" },
    { "id": 5, "name": "化学", "icon": "https://example.com/c5.png" }
  ]
}
```

### 3.3 课程管理

#### 3.3.1 获取课程列表

**接口地址**：`/courses`
**请求方式**：`GET`
**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| subjectId | Integer | 否 | 学科ID |
| grade | String | 否 | 年级 |
| type | String | 否 | 课程类型（video, audio, live） |
| sort | String | 否 | 排序方式（hot, new, price_asc, price_desc） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 100,
    "page": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "title": "小学数学基础课程",
        "cover": "https://example.com/cover1.png",
        "price": "99.00",
        "t_price": "199.00",
        "type": "video",
        "students": 1234
      }
    ]
  }
}
```

#### 3.3.2 获取课程详情

**接口地址**：`/courses/:id`
**请求方式**：`GET`
**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 课程ID |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "title": "小学数学基础课程",
    "cover": "https://example.com/cover1.png",
    "grade": "小学",
    "subject": "数学",
    "type": "视频课程",
    "price": "99.00",
    "t_price": "199.00",
    "students": 1234,
    "lessons": 24,
    "rating": 4.8,
    "intro": "<p>本课程涵盖小学数学基础知识...</p>",
    "chapters": [
      {
        "title": "第一章：整数的认识",
        "lessons": [
          { "id": 1, "title": "1.1 数字的认识", "duration": "15:30" },
          { "id": 2, "title": "1.2 数的大小比较", "duration": "12:45" }
        ]
      }
    ],
    "teacher": {
      "name": "张老师",
      "title": "小学数学高级教师",
      "experience": "10年教学经验",
      "avatar": "https://example.com/teacher1.png",
      "intro": "<p>张老师，小学数学高级教师...</p>"
    },
    "reviews": [
      {
        "user": "小明妈妈",
        "rating": 5,
        "time": "2024-05-10",
        "content": "课程非常好，孩子很喜欢...",
        "image": ""
      }
    ]
  }
}
```

#### 3.3.3 购买课程

**接口地址**：`/courses/:id/buy`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 课程ID |

**响应数据**：

```json
{
  "code": 200,
  "message": "购买成功",
  "data": {
    "orderId": "20240520123456",
    "courseId": 1,
    "price": "99.00",
    "createTime": "2024-05-20 14:30:00"
  }
}
```

#### 3.3.4 检查课程是否已购买

**接口地址**：`/courses/:id/check-purchase`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 课程ID |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "isPurchased": true
  }
}
```

#### 3.3.5 收藏/取消收藏课程

**接口地址**：`/courses/:id/collection`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 课程ID |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| action | String | 是 | 操作类型（collect, cancel） |

**响应数据**：

```json
{
  "code": 200,
  "message": "收藏成功",
  "data": {
    "isCollected": true
  }
}
```

#### 3.3.6 检查课程是否已收藏

**接口地址**：`/courses/:id/check-collection`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 课程ID |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "isCollected": true
  }
}
```

### 3.4 学习管理

#### 3.4.1 开始学习

**接口地址**：`/learn/start`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| courseId | Integer | 是 | 课程ID |
| lessonId | Integer | 否 | 课时ID，默认第一课时 |

**响应数据**：

```json
{
  "code": 200,
  "message": "开始学习成功",
  "data": {
    "learnId": 1,
    "courseId": 1,
    "lessonId": 1,
    "startTime": "2024-05-20 14:35:00"
  }
}
```

#### 3.4.2 获取学习记录

**接口地址**：`/learn/records`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| courseId | Integer | 否 | 课程ID，查询单课程的学习记录 |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": [
    {
      "id": 1,
      "courseId": 1,
      "courseTitle": "小学数学基础课程",
      "lessonId": 1,
      "lessonTitle": "1.1 数字的认识",
      "progress": 50,
      "lastLearnTime": "2024-05-20 14:40:00",
      "totalTime": 300
    }
  ]
}
```

### 3.5 订单管理

#### 3.5.1 获取订单列表

**接口地址**：`/orders`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |
| status | String | 否 | 订单状态（pending, paid, completed, canceled） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 5,
    "page": 1,
    "pageSize": 10,
    "list": [
      {
        "id": "20240520123456",
        "courseId": 1,
        "courseTitle": "小学数学基础课程",
        "price": "99.00",
        "status": "paid",
        "createTime": "2024-05-20 14:30:00"
      }
    ]
  }
}
```

### 3.6 收藏管理

#### 3.6.1 获取收藏列表

**接口地址**：`/collections`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 3,
    "page": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "courseId": 1,
        "courseTitle": "小学数学基础课程",
        "cover": "https://example.com/cover1.png",
        "price": "99.00",
        "collectTime": "2024-05-19 10:20:00"
      }
    ]
  }
}
```

### 3.7 搜索功能

#### 3.7.1 搜索课程

**接口地址**：`/search/courses`
**请求方式**：`GET`
**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| keyword | String | 是 | 搜索关键词 |
| page | Integer | 否 | 页码，默认1 |
| pageSize | Integer | 否 | 每页数量，默认10 |

**响应数据**：

```json
{
  "code": 200,
  "message": "搜索成功",
  "data": {
    "total": 20,
    "page": 1,
    "pageSize": 10,
    "list": [
      {
        "id": 1,
        "title": "小学数学基础课程",
        "cover": "https://example.com/cover1.png",
        "price": "99.00",
        "t_price": "199.00",
        "type": "video",
        "students": 1234
      }
    ]
  }
}
```

### 3.8 个人中心相关

#### 3.8.1 获取学习统计数据

**接口地址**：`/profile/learning-stats`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "orders": 3,
    "collections": 5,
    "learningHours": 45.5,
    "points": 2340
  }
}
```

## 4. 数据模型设计

### 4.1 用户表（user）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 用户ID |
| username | String | 用户名 |
| password | String | 密码（加密存储） |
| openid | String | 微信openid |
| nickname | String | 昵称 |
| avatar | String | 头像URL |
| phone | String | 手机号 |
| gender | Integer | 性别（0：未知，1：男，2：女） |
| grade | String | 年级 |
| school | String | 学校 |
| role | String | 角色（admin, teacher, student） |
| create_time | DateTime | 创建时间 |
| update_time | DateTime | 更新时间 |

### 4.2 课程表（course）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 课程ID |
| title | String | 课程标题 |
| cover | String | 封面图片URL |
| grade | String | 年级 |
| subject_id | Integer | 学科ID |
| type | String | 课程类型（video, audio, live） |
| price | Decimal | 价格 |
| t_price | Decimal | 原价 |
| students | Integer | 学习人数 |
| lessons | Integer | 课时数 |
| rating | Decimal | 评分 |
| intro | Text | 课程介绍 |
| teacher_id | Integer | 教师ID |
| create_time | DateTime | 创建时间 |
| update_time | DateTime | 更新时间 |

### 4.3 章节表（chapter）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 章节ID |
| course_id | Integer | 课程ID |
| title | String | 章节标题 |
| sort | Integer | 排序 |
| create_time | DateTime | 创建时间 |

### 4.4 课时表（lesson）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 课时ID |
| chapter_id | Integer | 章节ID |
| title | String | 课时标题 |
| duration | String | 时长（如：15:30） |
| video_url | String | 视频URL |
| sort | Integer | 排序 |
| create_time | DateTime | 创建时间 |

### 4.5 订单表（order）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | String | 订单号 |
| user_id | Integer | 用户ID |
| course_id | Integer | 课程ID |
| price | Decimal | 价格 |
| status | String | 状态（pending, paid, completed, canceled） |
| create_time | DateTime | 创建时间 |
| pay_time | DateTime | 支付时间 |

### 4.6 收藏表（collection）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 收藏ID |
| user_id | Integer | 用户ID |
| course_id | Integer | 课程ID |
| create_time | DateTime | 收藏时间 |

### 4.7 学习记录表（learn_record）

| 字段名 | 数据类型 | 描述 |
|-------|---------|------|
| id | Integer | 记录ID |
| user_id | Integer | 用户ID |
| course_id | Integer | 课程ID |
| lesson_id | Integer | 课时ID |
| progress | Integer | 学习进度（百分比） |
| last_learn_time | DateTime | 最后学习时间 |
| total_time | Integer | 总学习时长（秒） |
| create_time | DateTime | 创建时间 |
| update_time | DateTime | 更新时间 |

## 5. 安全设计

1. **接口鉴权**：所有需要登录的接口必须使用JWT令牌进行鉴权
2. **密码加密**：用户密码必须使用BCrypt等安全算法进行加密存储
3. **参数校验**：所有接口参数必须进行严格校验，防止SQL注入、XSS等攻击
4. **接口限流**：对高频接口进行限流，防止恶意请求
5. **数据加密**：敏感数据（如手机号）在传输和存储过程中进行加密处理
6. **日志记录**：关键操作必须记录日志，便于审计和排查问题

## 6. 部署建议

1. **服务部署**：建议使用Docker容器化部署，便于扩展和维护
2. **数据库**：使用MySQL或PostgreSQL作为主数据库
3. **缓存**：使用Redis缓存热点数据，提高系统性能
4. **文件存储**：使用OSS或CDN存储静态资源（如图片、视频）
5. **监控**：部署Prometheus和Grafana进行系统监控
6. **日志**：使用ELK或Loki进行日志收集和分析

## 7. 接口版本管理

1. 接口版本号通过URL路径进行管理，如：`/api/v1/courses`
2. 当接口发生不兼容变更时，应升级版本号
3. 旧版本接口应保留一段时间，便于客户端平滑迁移
4. 版本号格式：v+数字（如：v1, v2）

## 8. 测试建议

1. **单元测试**：对每个接口进行单元测试，覆盖率不低于80%
2. **集成测试**：测试接口之间的交互是否正常
3. **性能测试**：测试接口在高并发场景下的性能表现
4. **安全测试**：进行渗透测试，发现并修复安全漏洞
5. **自动化测试**：使用Postman或JMeter进行自动化测试

## 9. 文档维护

1. 接口文档应与代码同步更新
2. 每次接口变更后，应及时更新文档
3. 文档应包含接口的所有参数、响应格式和错误码
4. 建议使用Swagger或Postman进行接口文档管理

---

以上是中小学在线教育小程序的API文档，后端开发人员可以根据此文档进行接口开发。如有任何疑问或建议，请随时沟通。