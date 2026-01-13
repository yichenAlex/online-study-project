<template>
  <div class="order-list">
    <div class="search-bar">
      <el-input v-model="searchForm.orderNo" placeholder="订单号" style="width: 200px; margin-right: 10px;"></el-input>
      <el-input v-model="searchForm.username" placeholder="用户名" style="width: 200px; margin-right: 10px;"></el-input>
      <el-select v-model="searchForm.status" placeholder="订单状态" style="width: 150px; margin-right: 10px;">
        <el-option label="全部" value=""></el-option>
        <el-option label="待支付" value="0"></el-option>
        <el-option label="已支付" value="1"></el-option>
        <el-option label="已完成" value="2"></el-option>
        <el-option label="已取消" value="3"></el-option>
      </el-select>
      <el-button type="primary" @click="search">搜索</el-button>
    </div>
    
    <el-table :data="orderList" style="width: 100%" border>
      <el-table-column prop="id" label="ID" width="80"></el-table-column>
      <el-table-column prop="orderNo" label="订单号"></el-table-column>
      <el-table-column prop="username" label="用户名"></el-table-column>
      <el-table-column prop="courseTitle" label="课程名称"></el-table-column>
      <el-table-column prop="price" label="订单金额"></el-table-column>
      <el-table-column prop="status" label="订单状态">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status === 0" type="warning">待支付</el-tag>
          <el-tag v-else-if="scope.row.status === 1" type="success">已支付</el-tag>
          <el-tag v-else-if="scope.row.status === 2" type="info">已完成</el-tag>
          <el-tag v-else-if="scope.row.status === 3" type="danger">已取消</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
      <el-table-column label="操作" width="150">
        <template slot-scope="scope">
          <el-button type="primary" size="small" @click="viewDetail(scope.row.id)">详情</el-button>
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
import { getOrderList } from '@/api/order'

export default {
  data() {
    return {
      searchForm: {
        orderNo: '',
        username: '',
        status: ''
      },
      orderList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0
    }
  },
  mounted() {
    this.loadOrders()
  },
  methods: {
    loadOrders() {
      const params = {
        page: this.currentPage,
        pageSize: this.pageSize,
        orderNo: this.searchForm.orderNo,
        username: this.searchForm.username,
        status: this.searchForm.status
      }
      getOrderList(params).then(response => {
        this.orderList = response.data.list
        this.total = response.data.total
      })
    },
    search() {
      this.currentPage = 1
      this.loadOrders()
    },
    viewDetail(id) {
      this.$router.push(`/order/detail/${id}`)
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.loadOrders()
    },
    handleCurrentChange(current) {
      this.currentPage = current
      this.loadOrders()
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