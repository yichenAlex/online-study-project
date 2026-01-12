<template>
  <div class="order-detail">
    <el-card shadow="hover">
      <div slot="header" class="clearfix">
        <span>订单详情</span>
        <el-button style="float: right; padding: 3px 0" @click="goBack">返回</el-button>
      </div>
      
      <el-form :model="order" label-width="120px">
        <el-form-item label="订单编号">
          <el-input v-model="order.orderNo" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="用户ID">
          <el-input v-model="order.userId" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="课程ID">
          <el-input v-model="order.courseId" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="课程名称">
          <el-input v-model="order.courseName" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="订单金额">
          <el-input v-model="order.amount" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="订单状态">
          <el-select v-model="order.status" placeholder="请选择订单状态">
            <el-option label="待支付" value="pending"></el-option>
            <el-option label="已支付" value="paid"></el-option>
            <el-option label="已取消" value="cancelled"></el-option>
            <el-option label="已退款" value="refunded"></el-option>
          </el-select>
        </el-form-item>
        
        <el-form-item label="创建时间">
          <el-input v-model="order.createdAt" readonly></el-input>
        </el-form-item>
        
        <el-form-item label="支付时间">
          <el-input v-model="order.paidAt" readonly></el-input>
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
import { getOrderDetail, updateOrderStatus } from '@/api/order'

export default {
  name: 'OrderDetail',
  data() {
    return {
      order: {
        id: '',
        orderNo: '',
        userId: '',
        courseId: '',
        courseName: '',
        amount: '',
        status: '',
        createdAt: '',
        paidAt: ''
      }
    }
  },
  mounted() {
    this.getOrderInfo()
  },
  methods: {
    getOrderInfo() {
      const id = this.$route.params.id
      getOrderDetail(id).then(response => {
        this.order = response.data
      })
    },
    updateStatus() {
      updateOrderStatus(this.order).then(response => {
        this.$message.success('状态更新成功')
      })
    },
    goBack() {
      this.$router.push('/order/list')
    }
  }
}
</script>

<style scoped>
.order-detail {
  padding: 20px;
}
.clearfix {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>