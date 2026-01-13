<template>
  <div class="course-list">
    <div class="search-bar">
      <el-input v-model="searchForm.title" placeholder="课程名称" style="width: 200px; margin-right: 10px;"></el-input>
      <el-select v-model="searchForm.type" placeholder="课程类型" style="width: 150px; margin-right: 10px;">
        <el-option label="全部" value=""></el-option>
        <el-option label="视频" value="video"></el-option>
        <el-option label="音频" value="audio"></el-option>
        <el-option label="图文" value="media"></el-option>
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
      <el-button type="success" @click="addCourse">添加课程</el-button>
    </div>
    
    <el-table :data="courseList" style="width: 100%" border>
      <el-table-column prop="id" label="ID" width="80"></el-table-column>
      <el-table-column prop="title" label="课程名称"></el-table-column>
      <el-table-column prop="teacher" label="讲师"></el-table-column>
      <el-table-column prop="type" label="课程类型">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.type === 'video'" type="success">视频</el-tag>
          <el-tag v-else-if="scope.row.type === 'audio'" type="warning">音频</el-tag>
          <el-tag v-else-if="scope.row.type === 'media'" type="info">图文</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="price" label="价格"></el-table-column>
      <el-table-column prop="students" label="学习人数"></el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
      <el-table-column label="操作" width="150">
        <template slot-scope="scope">
          <el-button type="primary" size="small" @click="editCourse(scope.row.id)">编辑</el-button>
          <el-button type="danger" size="small" @click="deleteCourse(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <div class="pagination">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total">
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { getCourseList, deleteCourse } from '@/api/course'

export default {
  data() {
    return {
      searchForm: {
        title: '',
        type: ''
      },
      courseList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0
    }
  },
  mounted() {
    this.loadCourses()
  },
  methods: {
    loadCourses() {
      const params = {
        page: this.currentPage,
        pageSize: this.pageSize,
        title: this.searchForm.title,
        type: this.searchForm.type
      }
      getCourseList(params).then(response => {
        this.courseList = response.data.list
        this.total = response.data.total
      })
    },
    search() {
      this.currentPage = 1
      this.loadCourses()
    },
    addCourse() {
      this.$router.push('/course/add')
    },
    editCourse(id) {
      this.$router.push(`/course/edit/${id}`)
    },
    deleteCourse(id) {
      this.$confirm('确定要删除该课程吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteCourse(id).then(() => {
          this.$message({
            message: '删除成功',
            type: 'success'
          })
          this.loadCourses()
        })
      })
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadCourses()
    },
    handleCurrentChange(current) {
      this.currentPage = current
      this.loadCourses()
    }
  }
}
</script>

<style scoped>
.search-bar {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  text-align: right;
}
</style>