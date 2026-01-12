import request from '@/utils/request'

// 获取学习数据统计
export function getLearningStatistics(params) {
  return request({
    url: '/vue-admin-template/statistics/learning',
    method: 'get',
    params
  })
}

// 获取课程销售统计
export function getSalesStatistics(params) {
  return request({
    url: '/vue-admin-template/statistics/sales',
    method: 'get',
    params
  })
}