import request from '@/utils/request'

// 获取课程列表
export function getCourseList(params) {
  return request({
    url: '/vue-admin-template/course/list',
    method: 'get',
    params
  })
}

// 获取课程详情
export function getCourseDetail(id) {
  return request({
    url: `/vue-admin-template/course/detail/${id}`,
    method: 'get'
  })
}

// 添加课程
export function addCourse(data) {
  return request({
    url: '/vue-admin-template/course/add',
    method: 'post',
    data
  })
}

// 更新课程
export function updateCourse(data) {
  return request({
    url: `/vue-admin-template/course/update/${data.id}`,
    method: 'put',
    data
  })
}

// 删除课程
export function deleteCourse(id) {
  return request({
    url: `/vue-admin-template/course/delete/${id}`,
    method: 'delete'
  })
}

// 上传课程封面
export function uploadCourseCover(file) {
  return request({
    url: '/vue-admin-template/course/uploadCover',
    method: 'post',
    data: file,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}