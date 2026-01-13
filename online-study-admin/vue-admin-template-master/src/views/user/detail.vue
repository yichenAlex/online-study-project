<template>
  <div class="user-detail">
    <el-card shadow="hover">
      <div slot="header" class="clearfix">
        <span>用户详情</span>
        <el-button style="float: right; padding: 3px 0" @click="goBack">返回</el-button>
      </div>
      
      <el-form :model="user" label-width="120px">
        <el-form-item label="用户ID">
          <el-input v-model="user._id" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="用户名">
          <el-input v-model="user.username" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="邮箱">
          <el-input v-model="user.email" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="手机号">
          <el-input v-model="user.phone" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="昵称">
          <el-input v-model="user.nickname" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="用户状态">
          <el-select v-model="user.status" placeholder="请选择用户状态">
            <el-option label="启用" value="1"></el-option>
            <el-option label="禁用" value="0"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="注册时间">
          <el-input v-model="user.createdAt" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="最后登录时间">
          <el-input v-model="user.lastLoginAt" readonly></el-input>
        </el-form-item>
      </el-form>
      
      <div class="text-right" style="margin-top: 20px">
        <el-button @click="goBack">返回</el-button>
        <el-button type="primary" @click="updateStatus">更新状态</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getUserDetail, updateUserStatus } from '@/api/user'

export default {
  name: 'UserDetail',
  data() {
    return {
      user: {
        id: '',
        username: '',
        email: '',
        phone: '',
        nickname: '',
        status: '',
        createdAt: '',
        lastLoginAt: ''
      }
    }
  },
  mounted() {
    this.getUserInfo()
  },
  methods: {
    getUserInfo() {
      const id = this.$route.params.id
      getUserDetail(id).then(response => {
        const userData = response.data
        // 确保状态值为字符串类型，与下拉框选项值匹配
        userData.status = userData.status.toString()
        this.user = userData
      })
    },
    updateStatus() {
      // 将字符串状态值转换为数字类型：'1' → 1，'0' → 0
      const userData = {
        ...this.user,
        status: parseInt(this.user.status)
      }
      updateUserStatus(userData).then(response => {
        this.$message.success('状态更新成功')
      })
    },
    goBack() {
      this.$router.push('/user/list')
    }
  }
}
</script>

<style scoped>
.user-detail {
  padding: 20px;
}
.clearfix {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>