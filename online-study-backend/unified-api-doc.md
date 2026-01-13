# 在线学习平台统一API文档

## 1. 项目概述

本API文档描述了在线学习平台的后端接口设计，涵盖了管理后台和小程序端的所有功能模块。所有接口均基于RESTful风格设计，返回JSON格式数据。

## 2. 基础信息

### 2.1 接口前缀

- 管理后台端：`/api/admin`
- 小程序端：`/api/app`

### 2.2 响应格式

所有接口返回统一格式：

```json
{
  "code": 200,          // 状态码，200表示成功，其他表示失败
  "message": "success",   // 提示信息
  "data": {}              // 响应数据
}
```

### 2.3 错误码说明

| 错误码 | 说明 | 适用场景 |
|-------|------|----------|
| 200 | 成功 | 所有成功操作 |
| 400 | 请求参数错误 | 所有参数验证失败的情况 |
| 401 | 未授权，请登录 | 未提供token或token无效 |
| 403 | 拒绝访问 | 没有权限访问该资源 |
| 404 | 请求的资源不存在 | 资源不存在或已删除 |
| 405 | 请求方法不允许 | 使用了不支持的HTTP方法 |
| 500 | 服务器内部错误 | 服务器发生未知错误 |
| 40101 | token过期 | token已过期需要重新登录 |
| 40102 | 无效token | token格式错误或已被篡改 |
| 40103 | 其他客户端登录 | 账号在其他设备登录 |
| 40104 | 账号或密码错误 | 登录时账号或密码不正确 |
| 40301 | 没有操作权限 | 没有执行该操作的权限 |
| 409 | 资源冲突 | 资源已存在或冲突 |

## 3. 技术栈

- 后端框架：Spring Boot
- ORM框架：MyBatis Plus
- 数据库：MySQL
- 认证方式：JWT

## 4. 接口列表

### 4.1 用户管理模块

#### 4.1.1 用户登录（通用）

**接口地址**：`/api/{client}/user/login`
- `{client}`: admin 或 app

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
    "userInfo": {}
  }
}
```

#### 4.1.2 微信登录（小程序端）

**接口地址**：`/api/app/user/wechat-login`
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
    "userInfo": {}
  }
}
```

#### 4.1.3 获取用户信息（通用）

**接口地址**：`/api/{client}/user/info`
- `{client}`: admin 或 app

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
    "username": "admin",
    "nickname": "管理员",
    "avatar": "https://example.com/avatar.png",
    "role": "admin"
  }
}
```

#### 4.1.4 更新用户信息（通用）

**接口地址**：`/api/{client}/user/update`
- `{client}`: admin 或 app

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

**响应数据**：

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    "id": 1,
    "nickname": "新昵称",
    "avatar": "https://example.com/new-avatar.png",
    "gender": 1
  }
}
```

#### 4.1.5 退出登录（通用）

**接口地址**：`/api/{client}/user/logout`
- `{client}`: admin 或 app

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

#### 4.1.6 获取用户列表（管理后台端）

**接口地址**：`/api/admin/user/list`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码（默认1） |
| pageSize | Integer | 否 | 每页条数（默认10） |
| username | String | 否 | 用户名（可选，用于搜索） |
| status | Integer | 否 | 用户状态（可选，用于筛选） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 100,
    "list": [
      {
        "id": 1,
        "username": "admin",
        "email": "admin@example.com",
        "phone": "13800138000",
        "status": 1,
        "createTime": "2023-01-01 00:00:00"
      }
    ]
  }
}
```

#### 4.1.7 更新用户状态（管理后台端）

**接口地址**：`/api/admin/user/status/{id}`
**请求方式**：`PUT`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 用户ID |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| status | Integer | 是 | 用户状态（1-启用，0-禁用） |

**响应数据**：

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {}
}
```

### 4.2 课程管理模块

#### 4.2.1 获取课程列表（通用）

**接口地址**：`/api/{client}/courses`
- `{client}`: admin 或 app

**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码（默认1） |
| pageSize | Integer | 否 | 每页条数（默认10） |
| title | String | 否 | 课程标题（可选，用于搜索） |
| subjectId | Integer | 否 | 学科ID（小程序端） |
| grade | String | 否 | 年级（小程序端） |
| type | String | 否 | 课程类型（video, audio, live） |
| sort | String | 否 | 排序方式（hot, new, price_asc, price_desc）（小程序端） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 100,
    "list": [
      {
        "id": 1,
        "title": "Vue.js入门教程",
        "teacher": "张三",
        "type": "video",
        "price": 99.00,
        "cover": "https://example.com/cover1.png",
        "description": "Vue.js入门到精通",
        "students": 1234
      }
    ]
  }
}
```

#### 4.2.2 获取课程详情（通用）

**接口地址**：`/api/{client}/courses/{id}`
- `{client}`: admin 或 app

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
    "id": 1,
    "title": "Vue.js入门教程",
    "teacher": "张三",
    "type": "video",
    "price": 99.00,
    "cover": "https://example.com/cover1.png",
    "description": "Vue.js入门到精通",
    "students": 1234,
    "chapters": [
      {
        "title": "第一章：Vue基础",
        "lessons": [
          { "id": 1, "title": "1.1 Vue简介", "duration": "15:30" },
          { "id": 2, "title": "1.2 Vue安装", "duration": "12:45" }
        ]
      }
    ]
  }
}
```

#### 4.2.3 添加课程（管理后台端）

**接口地址**：`/api/admin/courses`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| title | String | 是 | 课程标题 |
| teacher | String | 是 | 讲师 |
| type | String | 是 | 课程类型 |
| price | Decimal | 是 | 价格 |
| cover | String | 是 | 封面图片URL |
| description | String | 是 | 课程描述 |

**响应数据**：

```json
{
  "code": 200,
  "message": "添加成功",
  "data": {
    "id": 1
  }
}
```

#### 4.2.4 更新课程（管理后台端）

**接口地址**：`/api/admin/courses/{id}`
**请求方式**：`PUT`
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
| title | String | 否 | 课程标题 |
| teacher | String | 否 | 讲师 |
| type | String | 否 | 课程类型 |
| price | Decimal | 否 | 价格 |
| cover | String | 否 | 封面图片URL |
| description | String | 否 | 课程描述 |

**响应数据**：

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {}
}
```

#### 4.2.5 删除课程（管理后台端）

**接口地址**：`/api/admin/courses/{id}`
**请求方式**：`DELETE`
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
  "message": "删除成功",
  "data": {}
}
```

#### 4.2.6 购买课程（小程序端）

**接口地址**：`/api/app/courses/{id}/buy`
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
    "orderId": "20230101000001",
    "courseId": 1,
    "price": "99.00",
    "createTime": "2023-01-01 12:00:00"
  }
}
```

### 4.3 订单管理模块

#### 4.3.1 获取订单列表（通用）

**接口地址**：`/api/{client}/orders`
- `{client}`: admin 或 app

**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码（默认1） |
| pageSize | Integer | 否 | 每页条数（默认10） |
| orderNo | String | 否 | 订单号（可选，用于搜索） |
| status | Integer | 否 | 订单状态（可选，用于筛选） |
| startTime | String | 否 | 开始时间（可选） |
| endTime | String | 否 | 结束时间（可选） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "total": 5,
    "list": [
      {
        "id": "20230101000001",
        "courseId": 1,
        "courseTitle": "Vue.js入门教程",
        "price": 99.00,
        "status": 1,
        "createTime": "2023-01-01 12:00:00",
        "payTime": "2023-01-01 12:01:00"
      }
    ]
  }
}
```

#### 4.3.2 获取订单详情（通用）

**接口地址**：`/api/{client}/orders/{id}`
- `{client}`: admin 或 app

**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | String | 是 | 订单号 |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": "20230101000001",
    "courseId": 1,
    "courseTitle": "Vue.js入门教程",
    "price": 99.00,
    "status": 1,
    "createTime": "2023-01-01 12:00:00",
    "payTime": "2023-01-01 12:01:00"
  }
}
```

#### 4.3.3 更新订单状态（管理后台端）

**接口地址**：`/api/admin/orders/{id}/status`
**请求方式**：`PUT`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | String | 是 | 订单号 |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| status | Integer | 是 | 订单状态（1-待支付，2-已支付，3-已取消，4-已完成） |

**响应数据**：

```json
{
  "code": 200,
  "message": "更新成功",
  "data": {}
}
```

### 4.4 统计数据模块（管理后台端）

#### 4.4.1 获取学习数据统计

**接口地址**：`/api/admin/statistics/learning`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| dateRange | Integer | 否 | 时间范围（7-近7天，30-近30天，90-近90天） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "totalUsers": 1000,
    "totalCourses": 50,
    "totalEnrollments": 2000,
    "totalLearningHours": 5000,
    "chartData": {
      "dates": ["2023-01-01", "2023-01-02"],
      "users": [100, 120],
      "hours": [200, 250]
    }
  }
}
```

#### 4.4.2 获取销售数据统计

**接口地址**：`/api/admin/statistics/sales`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| dateRange | Integer | 否 | 时间范围（7-近7天，30-近30天，90-近90天） |

**响应数据**：

```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "totalOrders": 500,
    "totalRevenue": 49500.00,
    "averageOrder": 99.00,
    "conversionRate": "2.5%",
    "chartData": {
      "dates": ["2023-01-01", "2023-01-02"],
      "orders": [50, 60],
      "revenue": [4950.00, 5940.00]
    }
  }
}
```

### 4.5 首页相关模块（小程序端）

#### 4.5.1 获取轮播图列表

**接口地址**：`/api/app/home/banners`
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
    }
  ]
}
```

#### 4.5.2 获取推荐课程列表

**接口地址**：`/api/app/home/recommended-courses`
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
    }
  ]
}
```

## 5. 数据模型设计

### 5.1 用户表（user）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | bigint | 20 | 否 | 是 | 用户ID |
| username | varchar | 50 | 否 | 否 | 用户名 |
| password | varchar | 100 | 否 | 否 | 密码（加密存储） |
| openid | varchar | 100 | 是 | 否 | 微信openid（小程序端） |
| nickname | varchar | 50 | 是 | 否 | 昵称 |
| avatar | varchar | 255 | 是 | 否 | 头像URL |
| email | varchar | 100 | 是 | 否 | 邮箱 |
| phone | varchar | 20 | 是 | 否 | 手机号 |
| gender | tinyint | 1 | 是 | 否 | 性别（0：未知，1：男，2：女） |
| grade | varchar | 20 | 是 | 否 | 年级（小程序端） |
| school | varchar | 100 | 是 | 否 | 学校（小程序端） |
| role | varchar | 20 | 否 | 否 | 角色（admin, teacher, student） |
| status | tinyint | 1 | 否 | 否 | 状态（1-启用，0-禁用） |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

### 5.2 课程表（course）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | bigint | 20 | 否 | 是 | 课程ID |
| title | varchar | 100 | 否 | 否 | 课程标题 |
| cover | varchar | 255 | 否 | 否 | 封面图片URL |
| grade | varchar | 20 | 是 | 否 | 年级 |
| subject_id | bigint | 20 | 是 | 否 | 学科ID |
| type | varchar | 20 | 否 | 否 | 课程类型（video, audio, live） |
| price | decimal | 10,2 | 否 | 否 | 价格 |
| t_price | decimal | 10,2 | 否 | 否 | 原价 |
| teacher | varchar | 50 | 否 | 否 | 讲师 |
| students | int | 11 | 否 | 否 | 学习人数 |
| lessons | int | 11 | 否 | 否 | 课时数 |
| rating | decimal | 3,2 | 否 | 否 | 评分 |
| description | text |  | 是 | 否 | 课程描述 |
| intro | text |  | 是 | 否 | 课程介绍（富文本） |
| teacher_id | bigint | 20 | 是 | 否 | 教师ID |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

### 5.3 订单表（order）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | varchar | 32 | 否 | 是 | 订单号 |
| user_id | bigint | 20 | 否 | 否 | 用户ID |
| course_id | bigint | 20 | 否 | 否 | 课程ID |
| price | decimal | 10,2 | 否 | 否 | 支付金额 |
| status | tinyint | 1 | 否 | 否 | 状态（1-待支付，2-已支付，3-已取消，4-已完成） |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| pay_time | datetime |  | 是 | 否 | 支付时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

### 5.4 学科表（subject）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | bigint | 20 | 否 | 是 | 学科ID |
| name | varchar | 50 | 否 | 否 | 学科名称 |
| icon | varchar | 255 | 是 | 否 | 学科图标 |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

### 5.5 章节表（chapter）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | bigint | 20 | 否 | 是 | 章节ID |
| course_id | bigint | 20 | 否 | 否 | 课程ID |
| title | varchar | 100 | 否 | 否 | 章节标题 |
| sort | int | 11 | 否 | 否 | 排序 |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

### 5.6 课时表（lesson）

| 字段名 | 数据类型 | 长度 | 允许空 | 主键 | 描述 |
|-------|---------|------|--------|------|------|
| id | bigint | 20 | 否 | 是 | 课时ID |
| chapter_id | bigint | 20 | 否 | 否 | 章节ID |
| title | varchar | 100 | 否 | 否 | 课时标题 |
| duration | varchar | 20 | 是 | 否 | 时长（如：15:30） |
| video_url | varchar | 255 | 是 | 否 | 视频URL |
| sort | int | 11 | 否 | 否 | 排序 |
| create_time | datetime |  | 否 | 否 | 创建时间 |
| update_time | datetime |  | 否 | 否 | 更新时间 |
| deleted | tinyint | 1 | 否 | 否 | 逻辑删除（1-已删除，0-未删除） |

## 6. 安全设计

1. **接口鉴权**：所有需要登录的接口必须使用JWT令牌进行鉴权
2. **密码加密**：用户密码必须使用BCrypt等安全算法进行加密存储
3. **参数校验**：所有接口参数必须进行严格校验，防止SQL注入、XSS等攻击
4. **接口限流**：对高频接口进行限流，防止恶意请求
5. **数据加密**：敏感数据（如手机号）在传输和存储过程中进行加密处理
6. **日志记录**：关键操作必须记录日志，便于审计和排查问题
7. **权限控制**：基于角色的权限控制（RBAC），不同角色只能访问对应权限的接口

## 7. 部署建议

1. **服务部署**：建议使用Docker容器化部署，便于扩展和维护
2. **数据库**：使用MySQL 8.0或以上版本，配置主从复制提高可用性
3. **缓存**：使用Redis 6.0或以上版本，缓存热点数据，提高系统性能
4. **文件存储**：使用OSS或CDN存储静态资源（如图片、视频）
5. **监控**：部署Prometheus和Grafana进行系统监控
6. **日志**：使用ELK或Loki进行日志收集和分析
7. **负载均衡**：使用Nginx或Kong进行负载均衡，提高系统可用性

## 8. 接口版本管理

1. 接口版本号通过URL路径进行管理，如：`/api/v1/admin/user/login`
2. 当接口发生不兼容变更时，应升级版本号
3. 旧版本接口应保留一段时间，便于客户端平滑迁移
4. 版本号格式：v+数字（如：v1, v2）

## 9. 测试建议

1. **单元测试**：对每个接口进行单元测试，覆盖率不低于80%
2. **集成测试**：测试接口之间的交互是否正常
3. **性能测试**：测试接口在高并发场景下的性能表现
4. **安全测试**：进行渗透测试，发现并修复安全漏洞
5. **自动化测试**：使用Postman或JMeter进行自动化测试

## 10. 文档维护

1. 接口文档应与代码同步更新
2. 每次接口变更后，应及时更新文档
3. 文档应包含接口的所有参数、响应格式和错误码
4. 建议使用Swagger或Postman进行接口文档管理

## 11. 版本说明

| 版本 | 日期 | 说明 |
| ---- | ---- | ---- |
| 1.0 | 2026-01-13 | 初始版本，整合管理后台和小程序端接口 |
