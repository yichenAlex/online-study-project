const Mock = require('mockjs')

const data = Mock.mock({
  'courses|20': [{
    'id|+1': 1,
    'title': '@ctitle(10, 20)',
    'teacher': '@cname',
    'type|1': ['video', 'audio', 'media'],
    'price|0-999.2': 1,
    'cover': 'https://picsum.photos/200/150',
    'description': '@cparagraph(3, 5)',
    'students|0-2000': 1,
    'createTime': '@datetime'
  }]
})

module.exports = [
  {
    url: '/vue-admin-template/course/list',
    type: 'get',
    response: config => {
      const { title, type, page = 1, pageSize = 10 } = config.query
      
      let filteredList = data.courses
      if (title) {
        filteredList = filteredList.filter(item => item.title.includes(title))
      }
      if (type) {
        filteredList = filteredList.filter(item => item.type === type)
      }
      
      const startIndex = (page - 1) * pageSize
      const endIndex = page * pageSize
      const total = filteredList.length
      const list = filteredList.slice(startIndex, endIndex)
      
      return {
        code: 20000,
        data: {
          total,
          list
        }
      }
    }
  },
  {
    url: '/vue-admin-template/course/detail/(.*)',
    type: 'get',
    response: config => {
      const id = parseInt(config.url.split('/').pop())
      const course = data.courses.find(item => item.id === id)
      return {
        code: 20000,
        data: course || {}
      }
    }
  },
  {
    url: '/vue-admin-template/course/add',
    type: 'post',
    response: config => {
      const newCourse = {
        ...config.body,
        id: data.courses.length + 1,
        students: 0,
        createTime: new Date().toISOString()
      }
      data.courses.push(newCourse)
      return {
        code: 20000,
        message: '添加成功'
      }
    }
  },
  {
    url: '/vue-admin-template/course/update/(.*)',
    type: 'put',
    response: config => {
      const id = parseInt(config.url.split('/').pop())
      const index = data.courses.findIndex(item => item.id === id)
      if (index !== -1) {
        data.courses[index] = { ...data.courses[index], ...config.body }
        return {
          code: 20000,
          message: '更新成功'
        }
      } else {
        return {
          code: 50000,
          message: '课程不存在'
        }
      }
    }
  },
  {
    url: '/vue-admin-template/course/delete/(.*)',
    type: 'delete',
    response: config => {
      const id = parseInt(config.url.split('/').pop())
      const index = data.courses.findIndex(item => item.id === id)
      if (index !== -1) {
        data.courses.splice(index, 1)
        return {
          code: 20000,
          message: '删除成功'
        }
      } else {
        return {
          code: 50000,
          message: '课程不存在'
        }
      }
    }
  },
  {
    url: '/vue-admin-template/course/uploadCover',
    type: 'post',
    response: config => {
      return {
        code: 20000,
        data: {
          url: 'https://picsum.photos/200/150?' + Math.random()
        },
        message: '上传成功'
      }
    }
  }
]