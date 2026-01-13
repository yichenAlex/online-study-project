# 在线学习平台接口文档

## 1. 项目说明

本文档用于描述在线学习平台的前端API接口需求，供后端开发人员参考。所有接口均基于RESTful风格设计，返回JSON格式数据。

## 2. 接口通用规范

### 2.1 响应格式

所有接口返回统一格式：

```json
{
  "code": 20000,          // 状态码，20000表示成功，其他表示失败
  "message": "success",   // 提示信息
  "data": {}              // 响应数据
}
```

### 2.2 状态码说明

| 状态码 | 说明 |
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

- **接口路径**：`/vue-admin-template/user/login`
- **请求方法**：`POST`
- **请求参数**：
  ```json
  {
    "username": "admin",    // 用户名
    "password": "111111"     // 密码
  }
  ```
- **响应数据**：
  ```json
  {
    "code": 20000,
    "data": {
      "token": "admin-token"  // 登录令牌
    }
  }
  ```
- **接口描述**：用户登录，获取访问令牌

#### 3.1.2 获取用户信息

- **接口路径**：`/vue-admin-template/user/info`
- **请求方法**：`GET`
- **请求参数**：
  - `token`：登录令牌（query参数）
- **响应数据**：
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
- **接口描述**：根据token获取用户信息

#### 3.1.3 用户退出

- **接口路径**：`/vue-admin-template/user/logout`
- **请求方法**：`POST`
- **请求参数**：无
- **响应数据**：
  ```json
  {
    "code": 20000,
    "data": "success"
  }
  ```
- **接口描述**：用户退出登录

#### 3.1.4 获取用户列表

- **接口路径**：`/vue-admin-template/user/list`
- **请求方法**：`GET`
- **请求参数**：
  - `page`：页码（默认1）
  - `pageSize`：每页条数（默认10）
  - `username`：用户名（可选，用于搜索）
  - `status`：用户状态（可选，用于筛选）
- **响应数据**：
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
- **接口描述**：获取用户列表，支持分页和搜索

#### 3.1.5 获取用户详情

- **接口路径**：`/vue-admin-template/user/detail/{id}`
- **请求方法**：`GET`
- **请求参数**：
  - `id`：用户ID（路径参数）
- **响应数据**：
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
- **接口描述**：获取指定用户的详细信息

#### 3.1.6 更新用户状态

- **接口路径**：`/vue-admin-template/user/status/{id}`
- **请求方法**：`PUT`
- **请求参数**：
  - `id`：用户ID（路径参数）
  - `status`：用户状态（1-启用，0-禁用）
- **响应数据**：
  ```json
  {
    "code": 20000,
    "message": "更新成功"
  }
  ```
- **接口描述**：更新用户状态

### 3.2 课程管理模块

#### 3.2.1 获取课程列表

- **接口路径**：`/vue-admin-template/course/list`
- **请求方法**：`GET`
- **请求参数**：
  - `page`：页码（默认1）
  - `pageSize`：每页条数（默认10）
  - `title`：课程标题（可选，用于搜索）
  - `type`：课程类型（可选，用于筛选）
- **响应数据**：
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
- **接口描述**：获取课程列表，支持分页和搜索

#### 3.2.2 获取课程详情

- **接口路径**：`/vue-admin-template/course/detail/{id}`
- **请求方法**：`GET`
- **请求参数**：
  - `id`：课程ID（路径参数）
- **响应数据**：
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
- **接口描述**：获取指定课程的详细信息

#### 3.2.3 添加课程

- **接口路径**：`/vue-admin-template/course/add`
- **请求方法**：`POST`
- **请求参数**：
  ```json
  {
    "title": "Vue.js入门教程",
    "teacher": "张三",
    "type": "video",
    "price": 99.00,
    "cover": "https://picsum.photos/200/150",
    "description": "Vue.js入门到精通"
  }
  ```
- **响应数据**：
  ```json
  {
    "code": 20000,
    "message": "添加成功"
  }
  ```
- **接口描述**：添加新课程

#### 3.2.4 更新课程

- **接口路径**：`/vue-admin-template/course/update/{id}`
- **请求方法**：`PUT`
- **请求参数**：
  - `id`：课程ID（路径参数）
  ```json
  {
    "title": "Vue.js进阶教程",
    "teacher": "张三",
    "type": "video",
    "price": 199.00,
    "cover": "https://picsum.photos/200/150",
    "description": "Vue.js进阶到高级"
  }
  ```
- **响应数据**：
  ```json
  {
    "code": 20000,
    "message": "更新成功"
  }
  ```
- **接口描述**：更新现有课程

#### 3.2.5 删除课程

- **接口路径**：`/vue-admin-template/course/delete/{id}`
- **请求方法**：`DELETE`
- **请求参数**：
  - `id`：课程ID（路径参数）
- **响应数据**：
  ```json
  {
    "code": 20000,
    "message": "删除成功"
  }
  ```
- **接口描述**：删除指定课程

#### 3.2.6 上传课程封面

- **接口路径**：`/vue-admin-template/course/uploadCover`
- **请求方法**：`POST`
- **请求参数**：
  - `file`：封面图片文件（multipart/form-data）
- **响应数据**：
  ```json
  {
    "code": 20000,
    "data": {
      "url": "https://example.com/cover.jpg"
    },
    "message": "上传成功"
  }
  ```
- **接口描述**：上传课程封面图片

### 3.3 订单管理模块

#### 3.3.1 获取订单列表

- **接口路径**：`/vue-admin-template/order/list`
- **请求方法**：`GET`
- **请求参数**：
  - `page`：页码（默认1）
  - `pageSize`：每页条数（默认10）
  - `orderNo`：订单号（可选，用于搜索）
  - `status`：订单状态（可选，用于筛选）
  - `startTime`：开始时间（可选）
  - `endTime`：结束时间（可选）
- **响应数据**：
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
- **接口描述**：获取订单列表，支持分页和搜索

#### 3.3.2 获取订单详情

- **接口路径**：`/vue-admin-template/order/detail/{id}`
- **请求方法**：`GET`
- **请求参数**：
  - `id`：订单ID（路径参数）
- **响应数据**：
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
- **接口描述**：获取指定订单的详细信息

#### 3.3.3 更新订单状态

- **接口路径**：`/vue-admin-template/order/status/{id}`
- **请求方法**：`PUT`
- **请求参数**：
  - `id`：订单ID（路径参数）
  - `status`：订单状态（1-待支付，2-已支付，3-已取消，4-已完成）
- **响应数据**：
  ```json
  {
    "code": 20000,
    "message": "更新成功"
  }
  ```
- **接口描述**：更新订单状态

### 3.4 统计数据模块

#### 3.4.1 获取学习数据统计

- **接口路径**：`/vue-admin-template/statistics/learning`
- **请求方法**：`GET`
- **请求参数**：
  - `dateRange`：时间范围（7-近7天，30-近30天，90-近90天）
- **响应数据**：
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
- **接口描述**：获取学习数据统计，包括总用户数、总课程数、总学习人数、总学习时长和趋势图表数据

#### 3.4.2 获取销售数据统计

- **接口路径**：`/vue-admin-template/statistics/sales`
- **请求方法**：`GET`
- **请求参数**：
  - `dateRange`：时间范围（7-近7天，30-近30天，90-近90天）
- **响应数据**：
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
- **接口描述**：获取销售数据统计，包括总订单数、总销售额、平均客单价、转化率和趋势图表数据

### 3.5 示例表格模块

#### 3.5.1 获取表格数据

- **接口路径**：`/vue-admin-template/table/list`
- **请求方法**：`GET`
- **请求参数**：
  - `page`：页码（默认1）
  - `limit`：每页条数（默认10）
- **响应数据**：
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
- **接口描述**：获取示例表格数据

## 4. 数据模型说明

### 4.1 用户表（user）

| 字段名 | 类型 | 说明 |
| ------ | ---- | ---- |
| id | int | 用户ID |
| username | varchar | 用户名 |
| password | varchar | 密码（加密存储） |
| email | varchar | 邮箱 |
| phone | varchar | 手机号 |
| status | tinyint | 状态（1-启用，0-禁用） |
| createTime | datetime | 创建时间 |
| updateTime | datetime | 更新时间 |

### 4.2 课程表（course）

| 字段名 | 类型 | 说明 |
| ------ | ---- | ---- |
| id | int | 课程ID |
| title | varchar | 课程标题 |
| teacher | varchar | 讲师 |
| type | varchar | 课程类型（video/audio/media） |
| price | decimal | 价格 |
| cover | varchar | 封面图片URL |
| description | text | 课程描述 |
| students | int | 学习人数 |
| createTime | datetime | 创建时间 |
| updateTime | datetime | 更新时间 |

### 4.3 订单表（order）

| 字段名 | 类型 | 说明 |
| ------ | ---- | ---- |
| id | int | 订单ID |
| orderNo | varchar | 订单号 |
| userId | int | 用户ID |
| courseId | int | 课程ID |
| price | decimal | 支付金额 |
| status | tinyint | 订单状态（1-待支付，2-已支付，3-已取消，4-已完成） |
| createTime | datetime | 创建时间 |
| payTime | datetime | 支付时间 |
| updateTime | datetime | 更新时间 |

### 4.4 学习记录表（learning_record）

| 字段名 | 类型 | 说明 |
| ------ | ---- | ---- |
| id | int | 记录ID |
| userId | int | 用户ID |
| courseId | int | 课程ID |
| learningHours | decimal | 学习时长（小时） |
| lastLearnTime | datetime | 最后学习时间 |
| createTime | datetime | 创建时间 |
| updateTime | datetime | 更新时间 |

## 5. 安全说明

1. 所有接口均需要在请求头中携带token：`Authorization: Bearer {token}`
2. 敏感数据（如密码）需要进行加密传输和存储
3. 接口需要进行权限验证，不同角色只能访问对应权限的接口
4. 接口需要进行参数验证，防止SQL注入、XSS等攻击
5. 接口需要添加限流措施，防止恶意请求

## 6. 版本说明

| 版本 | 日期 | 说明 |
| ---- | ---- | ---- |
| 1.0 | 2026-01-13 | 初始版本 |
