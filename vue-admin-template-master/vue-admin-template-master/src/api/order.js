import request from '@/utils/request'

// 获取订单列表
export function getOrderList(params) {
  return request({
    url: '/vue-admin-template/order/list',
    method: 'get',
    params
  })
}

// 获取订单详情
export function getOrderDetail(id) {
  return request({
    url: `/vue-admin-template/order/detail/${id}`,
    method: 'get'
  })
}

// 更新订单状态
export function updateOrderStatus(data) {
  return request({
    url: `/vue-admin-template/order/status/${data.id}`,
    method: 'put',
    data: { status: data.status }
  })
}