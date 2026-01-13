# 在线学习平台接口文档

## 1. 项目概述

本文档用于描述在线学习平台的前端API接口需求，供后端开发人员参考。所有接口均基于RESTful风格设计，返回JSON格式数据。

## 2. 基础信息

### 2.1 接口前缀
所有接口统一前缀：`/vue-admin-template`

### 2.2 响应格式

所有接口返回统一格式：

```json
{
  "code": 20000,          // 状态码，20000表示成功，其他表示失败
  "message": "success",   // 提示信息
  "data": {}              // 响应数据
}
```

### 2.3 错误码说明

| 错误码 | 说明 |
| ------ | ---- |
| 20000  | 成功 |
| 50008  | 无效token |
| 50012  | 其他客户端登录 |
| 50014  | token过期 |
| 60204  | 账号或密码错误 |
| 50000  | 服务器错误 |

## 3. 接口列表

### 3.1 用户管理模块

#### 3.1.1 用户登录

**接口地址**：`/user/login`
**请求方式**：`POST`
**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| username | String | 是 | 用户名 |
| password | String | 是 | 密码 |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "token": "admin-token"  // 登录令牌
  }
}
```

#### 3.1.2 获取用户信息

**接口地址**：`/user/info`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "roles": ["admin"],                  // 用户角色
    "name": "Super Admin",               // 用户名
    "avatar": "https://wpimg.wallstcn.com/..."  // 用户头像
  }
}
```

#### 3.1.3 用户退出

**接口地址**：`/user/logout`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**响应数据**：

```json
{
  "code": 20000,
  "data": "success"
}
```

#### 3.1.4 获取用户列表

**接口地址**：`/user/list`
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
  "code": 20000,
  "data": {
    "total": 100,          // 总条数
    "list": [              // 用户列表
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

#### 3.1.5 获取用户详情

**接口地址**：`/user/detail/{id}`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 用户ID |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "phone": "13800138000",
    "status": 1,
    "createTime": "2023-01-01 00:00:00"
  }
}
```

#### 3.1.6 更新用户状态

**接口地址**：`/user/status/{id}`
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
  "code": 20000,
  "message": "更新成功"
}
```

### 3.2 课程管理模块

#### 3.2.1 获取课程列表

**接口地址**：`/course/list`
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
| type | String | 否 | 课程类型（可选，用于筛选） |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "total": 20,
    "list": [
      {
        "id": 1,
        "title": "Vue.js入门教程",
        "teacher": "张三",
        "type": "video",
        "price": 99.00,
        "cover": "https://picsum.photos/200/150",
        "description": "Vue.js入门到精通",
        "students": 1234,
        "createTime": "2023-01-01 00:00:00"
      }
    ]
  }
}
```

#### 3.2.2 获取课程详情

**接口地址**：`/course/detail/{id}`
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
  "code": 20000,
  "data": {
    "id": 1,
    "title": "Vue.js入门教程",
    "teacher": "张三",
    "type": "video",
    "price": 99.00,
    "cover": "https://picsum.photos/200/150",
    "description": "Vue.js入门到精通",
    "students": 1234,
    "createTime": "2023-01-01 00:00:00"
  }
}
```

#### 3.2.3 添加课程

**接口地址**：`/course/add`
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
  "code": 20000,
  "message": "添加成功"
}
```

#### 3.2.4 更新课程

**接口地址**：`/course/update/{id}`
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
| title | String | 是 | 课程标题 |
| teacher | String | 是 | 讲师 |
| type | String | 是 | 课程类型 |
| price | Decimal | 是 | 价格 |
| cover | String | 是 | 封面图片URL |
| description | String | 是 | 课程描述 |

**响应数据**：

```json
{
  "code": 20000,
  "message": "更新成功"
}
```

#### 3.2.5 删除课程

**接口地址**：`/course/delete/{id}`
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
  "code": 20000,
  "message": "删除成功"
}
```

#### 3.2.6 上传课程封面

**接口地址**：`/course/uploadCover`
**请求方式**：`POST`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| file | File | 是 | 封面图片文件（multipart/form-data） |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "url": "https://example.com/cover.jpg"
  },
  "message": "上传成功"
}
```

### 3.3 订单管理模块

#### 3.3.1 获取订单列表

**接口地址**：`/order/list`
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
  "code": 20000,
  "data": {
    "total": 100,
    "list": [
      {
        "id": 1,
        "orderNo": "20230101000001",
        "userId": 1,
        "userName": "admin",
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

#### 3.3.2 获取订单详情

**接口地址**：`/order/detail/{id}`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 订单ID |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "id": 1,
    "orderNo": "20230101000001",
    "userId": 1,
    "userName": "admin",
    "courseId": 1,
    "courseTitle": "Vue.js入门教程",
    "price": 99.00,
    "status": 1,
    "createTime": "2023-01-01 12:00:00",
    "payTime": "2023-01-01 12:01:00"
  }
}
```

#### 3.3.3 更新订单状态

**接口地址**：`/order/status/{id}`
**请求方式**：`PUT`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**路径参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| id | Integer | 是 | 订单ID |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| status | Integer | 是 | 订单状态（1-待支付，2-已支付，3-已取消，4-已完成） |

**响应数据**：

```json
{
  "code": 20000,
  "message": "更新成功"
}
```

### 3.4 统计数据模块

#### 3.4.1 获取学习数据统计

**接口地址**：`/statistics/learning`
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
  "code": 20000,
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

#### 3.4.2 获取销售数据统计

**接口地址**：`/statistics/sales`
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
  "code": 20000,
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

### 3.5 示例表格模块

#### 3.5.1 获取表格数据

**接口地址**：`/table/list`
**请求方式**：`GET`
**请求头**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| Authorization | String | 是 | Bearer token |

**请求参数**：

| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| page | Integer | 否 | 页码（默认1） |
| limit | Integer | 否 | 每页条数（默认10） |

**响应数据**：

```json
{
  "code": 20000,
  "data": {
    "total": 200,
    "items": [
      {
        "id": 1,
        "date": "2023-01-01",
        "name": "张三",
        "address": "北京市朝阳区"
      }
    ]
  }
}
```

## 4. 数据模型设计

### 4.1 用户表（user）

| 字段名 | 数据类型 | 说明 |
|-------|---------|------|
| id | Integer | 用户ID |
| username | String | 用户名 |
| password | String | 密码（加密存储） |
| email | String | 邮箱 |
| phone | String | 手机号 |
| status | Integer | 状态（1-启用，0-禁用） |
| createTime | DateTime | 创建时间 |
| updateTime | DateTime | 更新时间 |

### 4.2 课程表（course）

| 字段名 | 数据类型 | 说明 |
|-------|---------|------|
| id | Integer | 课程ID |
| title | String | 课程标题 |
| teacher | String | 讲师 |
| type | String | 课程类型（video/audio/media） |
| price | Decimal | 价格 |
| cover | String | 封面图片URL |
| description | Text | 课程描述 |
| students | Integer | 学习人数 |
| createTime | DateTime | 创建时间 |
| updateTime | DateTime | 更新时间 |

### 4.3 订单表（order）

| 字段名 | 数据类型 | 说明 |
|-------|---------|------|
| id | Integer | 订单ID |
| orderNo | String | 订单号 |
| userId | Integer | 用户ID |
| courseId | Integer | 课程ID |
| price | Decimal | 支付金额 |
| status | Integer | 订单状态（1-待支付，2-已支付，3-已取消，4-已完成） |
| createTime | DateTime | 创建时间 |
| payTime | DateTime | 支付时间 |
| updateTime | DateTime | 更新时间 |

### 4.4 学习记录表（learning_record）

| 字段名 | 数据类型 | 说明 |
|-------|---------|------|
| id | Integer | 记录ID |
| userId | Integer | 用户ID |
| courseId | Integer | 课程ID |
| learningHours | Decimal | 学习时长（小时） |
| lastLearnTime | DateTime | 最后学习时间 |
| createTime | DateTime | 创建时间 |
| updateTime | DateTime | 更新时间 |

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

1. 接口版本号通过URL路径进行管理，如：`/vue-admin-template/v1/user/login`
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

## 10. 版本说明

| 版本 | 日期 | 说明 |
| ---- | ---- | ---- |
| 1.0 | 2026-01-13 | 初始版本 |
