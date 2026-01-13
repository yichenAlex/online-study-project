<template>
	<view class="order-list">
		<!-- 订单状态筛选 -->
		<view class="order-filter">
			<scroll-view scroll-x="true" class="filter-scroll">
				<view class="filter-item" :class="{ active: selectedStatus === 'all' }" @click="selectedStatus = 'all'">全部订单</view>
				<view class="filter-item" :class="{ active: selectedStatus === 'pending' }" @click="selectedStatus = 'pending'">待支付</view>
				<view class="filter-item" :class="{ active: selectedStatus === 'paid' }" @click="selectedStatus = 'paid'">已支付</view>
				<view class="filter-item" :class="{ active: selectedStatus === 'completed' }" @click="selectedStatus = 'completed'">已完成</view>
				<view class="filter-item" :class="{ active: selectedStatus === 'cancelled' }" @click="selectedStatus = 'cancelled'">已取消</view>
			</scroll-view>
		</view>

		<!-- 订单列表 -->
		<view class="order-container">
			<view class="order-item" v-for="order in filteredOrders" :key="order.id">
				<!-- 订单头部 -->
				<view class="order-header">
					<text class="order-time">{{ order.createTime }}</text>
					<text class="order-status" :class="order.status">{{ getStatusText(order.status) }}</text>
				</view>

				<!-- 订单内容 -->
				<view class="order-content" @click="goOrderDetail(order.id)">
					<image :src="order.course.cover" mode="aspectFill" style="width: 150rpx; height: 100rpx; border-radius: 8rpx;"></image>
					<view class="course-info">
						<text class="course-title">{{ order.course.title }}</text>
						<text class="course-teacher">{{ order.course.teacher }}</text>
					</view>
					<text class="order-price">¥{{ order.price }}</text>
				</view>

				<!-- 订单操作 -->
				<view class="order-actions">
					<view class="action-btn cancel" v-if="order.status === 'pending'" @click="cancelOrder(order.id)">取消订单</view>
					<view class="action-btn pay" v-if="order.status === 'pending'" @click="payOrder(order.id)">立即支付</view>
					<view class="action-btn view" @click="goOrderDetail(order.id)">查看详情</view>
					<view class="action-btn study" v-if="['paid', 'completed'].includes(order.status)" @click="goCourseDetail(order.courseId)">继续学习</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view class="empty-state" v-if="filteredOrders.length === 0">
				<text class="empty-text">暂无订单</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 订单列表数据
				orders: [
					{
						id: 1,
						courseId: 1,
						orderNo: 'ORD20240515001',
						price: '99.00',
						status: 'paid',
						createTime: '2024-05-15 14:30:00',
						payTime: '2024-05-15 14:35:00',
						course: {
							id: 1,
							title: '小学数学基础课程',
							cover: '/static/demo/cover/1.png',
							teacher: '张老师'
						}
					},
					{
						id: 2,
						courseId: 2,
						orderNo: 'ORD20240514002',
						price: '129.00',
						status: 'completed',
						createTime: '2024-05-14 19:45:00',
						payTime: '2024-05-14 19:50:00',
						completeTime: '2024-05-15 12:30:00',
						course: {
							id: 2,
							title: '初中英语语法精讲',
							cover: '/static/demo/cover/2.png',
							teacher: '李老师'
						}
					},
					{
						id: 3,
						courseId: 3,
						orderNo: 'ORD20240515003',
						price: '159.00',
						status: 'pending',
						createTime: '2024-05-15 16:20:00',
						course: {
							id: 3,
							title: '高中物理实验课',
							cover: '/static/demo/cover/3.png',
							teacher: '王老师'
						}
					}
				],
				// 选中的订单状态
				selectedStatus: 'all'
			}
		},
		computed: {
			// 筛选后的订单列表
			filteredOrders() {
				if (this.selectedStatus === 'all') {
					return this.orders;
				} else {
					return this.orders.filter(order => order.status === this.selectedStatus);
				}
			}
		},
		methods: {
			// 获取订单状态文本
			getStatusText(status) {
				const statusMap = {
					pending: '待支付',
					paid: '已支付',
					completed: '已完成',
					cancelled: '已取消'
				};
				return statusMap[status] || '未知状态';
			},
			// 取消订单
			cancelOrder(orderId) {
				uni.showModal({
					title: '取消订单',
					content: '您确定要取消该订单吗？',
					confirmText: '确定取消',
					cancelText: '再想想',
					success: (res) => {
						if (res.confirm) {
							// 模拟取消订单
							const order = this.orders.find(o => o.id === orderId);
							if (order) {
								order.status = 'cancelled';
								uni.showToast({
									title: '订单已取消',
									icon: 'success'
								});
							}
						}
					}
				});
			},
			// 支付订单
			payOrder(orderId) {
				// 模拟支付流程
				uni.showModal({
					title: '支付订单',
					content: '确认支付该订单吗？',
					confirmText: '立即支付',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							// 模拟支付成功
							const order = this.orders.find(o => o.id === orderId);
							if (order) {
								order.status = 'paid';
								order.payTime = new Date().toLocaleString();
								uni.showToast({
									title: '支付成功',
									icon: 'success'
								});
							}
						}
					}
				});
			},
			// 跳转到订单详情
			goOrderDetail(orderId) {
				uni.navigateTo({
					url: `/pages/order/detail?id=${orderId}`
				});
			},
			// 跳转到课程详情
			goCourseDetail(courseId) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${courseId}`
				});
			}
		},
		onLoad(options) {
			// 接收订单类型参数
			if (options.type) {
				// 这里可以根据类型过滤订单
				console.log('订单类型:', options.type);
			}
		}
	}
</script>

<style scoped>
	.order-list {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.order-filter {
		background-color: #fff;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.filter-scroll {
		white-space: nowrap;
		padding: 0 20rpx;
	}

	.filter-item {
		display: inline-block;
		padding: 10rpx 30rpx;
		margin-right: 20rpx;
		font-size: 28rpx;
		color: #666;
		background-color: #f5f5f5;
		border-radius: 30rpx;
	}

	.filter-item.active {
		color: #fff;
		background-color: #ff6b35;
	}

	.order-container {
		padding: 20rpx;
	}

	.order-item {
		background-color: #fff;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
		padding: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.order-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 20rpx;
		border-bottom: 1rpx solid #f5f5f5;
	}

	.order-time {
		font-size: 26rpx;
		color: #999;
	}

	.order-status {
		font-size: 26rpx;
		font-weight: 500;
	}

	.order-status.pending {
		color: #ff9800;
	}

	.order-status.paid {
		color: #4caf50;
	}

	.order-status.completed {
		color: #2196f3;
	}

	.order-status.cancelled {
		color: #999;
	}

	.order-content {
		display: flex;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #f5f5f5;
	}

	.course-info {
		flex: 1;
		margin-left: 20rpx;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.course-title {
		font-size: 28rpx;
		color: #333;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
		line-height: 40rpx;
	}

	.course-teacher {
		font-size: 24rpx;
		color: #999;
		margin-top: 10rpx;
	}

	.order-price {
		font-size: 32rpx;
		font-weight: bold;
		color: #ff6b35;
	}

	.order-actions {
		display: flex;
		justify-content: flex-end;
		padding-top: 20rpx;
	}

	.action-btn {
		padding: 10rpx 20rpx;
		margin-left: 20rpx;
		font-size: 26rpx;
		border-radius: 8rpx;
	}

	.action-btn.cancel {
		color: #999;
		border: 1rpx solid #ddd;
	}

	.action-btn.pay {
		color: #fff;
		background-color: #ff6b35;
	}

	.action-btn.view {
		color: #666;
		border: 1rpx solid #ddd;
	}

	.action-btn.study {
		color: #fff;
		background-color: #4caf50;
	}

	.empty-state {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
	}
</style>