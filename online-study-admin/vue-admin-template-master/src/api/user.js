import request from '@/utils/request'

// 用户登录
export function login(data) {
  return request({
    url: '/vue-admin-template/user/login',
    method: 'post',
    data
  })
}

// 获取用户信息
export function getInfo(token) {
  return request({
    url: '/vue-admin-template/user/info',
    method: 'get'
  })
}

// 用户退出
export function logout() {
  return request({
    url: '/vue-admin-template/user/logout',
    method: 'post'
  })
}

// 获取用户列表
export function getUserList(params) {
  return request({
    url: '/vue-admin-template/user/list',
    method: 'get',
    params
  })
}

// 获取用户详情
export function getUserDetail(id) {
  return request({
    url: `/vue-admin-template/user/detail/${id}`,
    method: 'get'
  })
}

// 更新用户状态
export function updateUserStatus(data) {
  // 将布尔值转换为数字：true → 1，false → 0
  const statusNum = data.status ? 1 : 0
  return request({
    url: `/vue-admin-template/user/status/${data._id}`,
    method: 'put',
    data: { status: statusNum }
  })
}
