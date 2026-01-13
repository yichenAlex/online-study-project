<template>
  <div class="user-list">
    <div class="search-bar">
      <el-input v-model="searchForm.username" placeholder="用户名" style="width: 200px; margin-right: 10px;"></el-input>
      <el-input v-model="searchForm.nickname" placeholder="昵称" style="width: 200px; margin-right: 10px;"></el-input>
      <el-select v-model="searchForm.status" placeholder="用户状态" style="width: 150px; margin-right: 10px;">
        <el-option label="全部" value=""></el-option>
        <el-option label="启用" value="1"></el-option>
        <el-option label="禁用" value="0"></el-option>
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
    </div>

    <el-table :data="userList" style="width: 100%" border>
      <el-table-column
        type="index"
        width="50" />
      <el-table-column prop="username" label="用户名"></el-table-column>
      <el-table-column prop="nickname" label="昵称"></el-table-column>
      <el-table-column prop="phone" label="手机号"></el-table-column>
      <el-table-column prop="email" label="邮箱"></el-table-column>
      <el-table-column prop="status" label="状态">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.status"
            active-text="启用"
            inactive-text="禁用"
            @change="handleStatusChange(scope.row)"
          ></el-switch>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
      <el-table-column label="操作" width="150">
        <template slot-scope="scope">
          <el-button type="primary" size="small" @click="viewDetail(scope.row._id)">详情</el-button>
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
import { getUserList, updateUserStatus } from '@/api/user'

export default {
  data() {
    return {
      searchForm: {
        username: '',
        nickname: '',
        status: ''
      },
      userList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0
    }
  },
  mounted() {
    this.loadUsers()
  },
  methods: {
    loadUsers() {
      const params = {
        page: this.currentPage,
        pageSize: this.pageSize,
        username: this.searchForm.username,
        nickname: this.searchForm.nickname,
        status: this.searchForm.status
      }
      getUserList(params).then(response => {
        // 将后端返回的数字状态转换为布尔值：1 → true，0 → false
        this.userList = response.data.list.map(user => ({
          ...user,
          status: user.status === 1
        }))
        this.total = response.data.total
      })
    },
    search() {
      this.currentPage = 1
      this.loadUsers()
    },
    viewDetail(id) {
      this.$router.push(`/user/detail/${id}`)
    },
    handleStatusChange(row) {
      updateUserStatus(row).then(() => {
        this.$message({
          message: '状态更新成功',
          type: 'success'
        })
      }).catch(() => {
        row.status = !row.status
        this.$message({
          message: '状态更新失败',
          type: 'error'
        })
      })
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadUsers()
    },
    handleCurrentChange(current) {
      this.currentPage = current
      this.loadUsers()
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
