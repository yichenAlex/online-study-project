<template>
  <div class="course-edit">
    <el-form :model="courseForm" label-width="100px" rules="rules" ref="courseForm">
      <el-form-item label="课程名称" prop="title">
        <el-input v-model="courseForm.title" placeholder="请输入课程名称"></el-input>
      </el-form-item>
      
      <el-form-item label="讲师" prop="teacher">
        <el-input v-model="courseForm.teacher" placeholder="请输入讲师姓名"></el-input>
      </el-form-item>
      
      <el-form-item label="课程类型" prop="type">
        <el-select v-model="courseForm.type" placeholder="请选择课程类型">
          <el-option label="视频" value="video"></el-option>
          <el-option label="音频" value="audio"></el-option>
          <el-option label="图文" value="media"></el-option>
        </el-select>
      </el-form-item>
      
      <el-form-item label="价格" prop="price">
        <el-input v-model="courseForm.price" placeholder="请输入课程价格"></el-input>
      </el-form-item>
      
      <el-form-item label="课程封面">
        <el-upload
          class="avatar-uploader"
          :action="uploadUrl"
          :headers="{ Authorization: 'Bearer ' + token }"
          :on-success="handleAvatarSuccess"
          :show-file-list="false">
          <img v-if="courseForm.cover" :src="courseForm.cover" class="avatar">
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item>
      
      <el-form-item label="课程简介" prop="description">
        <el-input v-model="courseForm.description" type="textarea" rows="5" placeholder="请输入课程简介"></el-input>
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="submitForm">保存</el-button>
        <el-button @click="goBack">返回</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { getCourseDetail, updateCourse } from '@/api/course'
import { mapGetters } from 'vuex'

export default {
  data() {
    return {
      courseForm: {
        id: '',
        title: '',
        teacher: '',
        type: '',
        price: 0,
        cover: '',
        description: ''
      },
      uploadUrl: process.env.VUE_APP_BASE_API + '/vue-admin-template/course/uploadCover',
      rules: {
        title: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
        teacher: [{ required: true, message: '请输入讲师姓名', trigger: 'blur' }],
        type: [{ required: true, message: '请选择课程类型', trigger: 'change' }],
        price: [{ required: true, message: '请输入课程价格', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.loadCourseDetail()
  },
  methods: {
    loadCourseDetail() {
      const id = this.$route.params.id
      getCourseDetail(id).then(response => {
        this.courseForm = response.data
      })
    },
    handleAvatarSuccess(res) {
      this.courseForm.cover = res.data.url
    },
    submitForm() {
      this.$refs.courseForm.validate((valid) => {
        if (valid) {
          updateCourse(this.courseForm).then(() => {
            this.$message({
              message: '课程更新成功',
              type: 'success'
            })
            this.$router.push('/course/list')
          })
        }
      })
    },
    goBack() {
      this.$router.push('/course/list')
    }
  },
  computed: {
    ...mapGetters(['token'])
  }
}
</script>

<style scoped>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all .3s;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>