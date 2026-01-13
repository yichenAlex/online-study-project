<template>
	<view class="personal-center">
		<!-- 用户信息区域 -->
		<view class="user-info">
			<image :src="userInfo.avatar" mode="aspectFill" style="width: 120rpx; height: 120rpx; border-radius: 60rpx;"></image>
			<view class="user-details">
				<text class="user-name">{{ userInfo.nickname }}</text>
				<text class="user-role">{{ userInfo.role }}</text>
			</view>
			<view class="user-settings" @click="goSettings">
				<text class="iconfont icon-setting"></text>
			</view>
		</view>

		<!-- 学习数据统计 -->
		<view class="learning-stats">
			<view class="stat-item" @click="goOrderList">
				<text class="stat-value">{{ stats.orders }}</text>
				<text class="stat-label">我的订单</text>
			</view>
			<view class="stat-item" @click="goCollectionList">
				<text class="stat-value">{{ stats.collections }}</text>
				<text class="stat-label">我的收藏</text>
			</view>
			<view class="stat-item" @click="goLearningCenter">
				<text class="stat-value">{{ stats.learningHours }}</text>
				<text class="stat-label">学习时长</text>
			</view>
			<!-- <view class="stat-item" @click="goPoints">
				<text class="stat-value">{{ stats.points }}</text>
				<text class="stat-label">我的积分</text>
			</view> -->
		</view>

		<!-- 功能菜单 -->
		<view class="menu-section">
			<view class="menu-title">学习管理</view>
			<view class="menu-list">
				<view class="menu-item" @click="goMyCourses">
					<text class="menu-icon">📚</text>
					<text class="menu-text">我的课程</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>
		</view>

		<view class="menu-section">
			<view class="menu-title">账户设置</view>
			<view class="menu-list">
				<view class="menu-item" @click="goProfile">
					<text class="menu-icon">👤</text>
					<text class="menu-text">个人资料</text>
					<text class="menu-arrow">→</text>
				</view>
				<!-- <view class="menu-item" @click="goAddress">
					<text class="menu-icon">📍</text>
					<text class="menu-text">收货地址</text>
					<text class="menu-arrow">→</text>
				</view> -->
			</view>
		</view>

		<!-- 退出登录按钮 -->
		<view class="logout-btn" @click="logout">退出登录</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 用户信息
				userInfo: {
					id: 1,
					nickname: '学生用户',
					avatar: '/static/logo.png',
					role: '普通会员',
					phone: '138****1234'
				},
				// 学习统计数据
				stats: {
					orders: 3,
					collections: 5,
					learningHours: 45.5,
					points: 2340
				}
			}
		},
		methods: {
			// 跳转到设置页面
			goSettings() {
				uni.navigateTo({
					url: '/pages/settings/index'
				});
			},
			// 跳转到订单列表
			goOrderList() {
				uni.navigateTo({
					url: '/pages/order/list'
				});
			},
			// 跳转到收藏列表
			goCollectionList() {
				uni.navigateTo({
					url: '/pages/collection/list'
				});
			},
			// 跳转到学习中心
			goLearningCenter() {
				uni.switchTab({
					url: '/pages/tabbar/learn/learn'
				});
			},
			// 跳转到积分页面
			goPoints() {
				uni.navigateTo({
					url: '/pages/points/index'
				});
			},
			// 跳转到我的课程
			goMyCourses() {
				uni.navigateTo({
					url: '/pages/order/list?type=course'
				});
			},
			// 跳转到我的考试
			goMyExams() {
				uni.navigateTo({
					url: '/pages/exam/my'
				});
			},
			// 跳转到我的问答
			goMyQuestions() {
				uni.navigateTo({
					url: '/pages/question/my'
				});
			},
			// 跳转到我的笔记
			goMyNotes() {
				uni.navigateTo({
					url: '/pages/note/my'
				});
			},
			// 跳转到个人资料
			goProfile() {
				uni.navigateTo({
					url: '/pages/profile/index'
				});
			},
			// 跳转到收货地址
			goAddress() {
				uni.navigateTo({
					url: '/pages/address/list'
				});
			},
			// 跳转到意见反馈
			goFeedback() {
				uni.navigateTo({
					url: '/pages/feedback/index'
				});
			},
			// 跳转到关于我们
			goAbout() {
				uni.navigateTo({
					url: '/pages/about/index'
				});
			},
			// 加载用户信息
			loadUserInfo() {
				const userInfo = uni.getStorageSync('userInfo');
				if (userInfo) {
					this.userInfo = {
						...this.userInfo,
						...userInfo
					};
				}
			},
			// 退出登录
			logout() {
				uni.showModal({
					title: '退出确认',
					content: '您确定要退出登录吗？',
					confirmText: '确定',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							// 清除用户登录状态
							uni.removeStorageSync('token');
							uni.removeStorageSync('userInfo');
							// 跳转到登录页面
							uni.navigateTo({
								url: '/pages/login/index'
							});
						}
					}
				});
			}
		},
		onLoad() {
			// 加载用户信息
			this.loadUserInfo();
		},
		onShow() {
			// 每次显示页面时刷新用户信息
			this.loadUserInfo();
		}
	}
</script>

<style scoped>
	.personal-center {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.user-info {
		background-color: #4a90e2;
		padding: 40rpx 30rpx;
		display: flex;
		align-items: center;
		color: #fff;
	}

	.user-details {
		margin-left: 30rpx;
		flex: 1;
	}

	.user-name {
		font-size: 36rpx;
		font-weight: bold;
		display: block;
		margin-bottom: 10rpx;
	}

	.user-role {
		font-size: 24rpx;
		background-color: rgba(255, 255, 255, 0.3);
		padding: 4rpx 16rpx;
		border-radius: 20rpx;
	}

	.user-settings {
		font-size: 36rpx;
	}

	.learning-stats {
		display: flex;
		background-color: #fff;
		margin: 20rpx 0;
		padding: 30rpx 0;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.stat-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.stat-value {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 8rpx;
	}

	.stat-label {
		font-size: 24rpx;
		color: #999;
	}

	.menu-section {
		background-color: #fff;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.menu-title {
		padding: 20rpx 30rpx;
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
		border-bottom: 1rpx solid #eee;
	}

	.menu-list {
		padding: 10rpx 0;
	}

	.menu-item {
		display: flex;
		align-items: center;
		padding: 25rpx 30rpx;
		border-bottom: 1rpx solid #f5f5f5;
	}

	.menu-item:last-child {
		border-bottom: none;
	}

	.menu-icon {
		font-size: 36rpx;
		margin-right: 20rpx;
	}

	.menu-text {
		flex: 1;
		font-size: 28rpx;
		color: #333;
	}

	.menu-arrow {
		font-size: 28rpx;
		color: #ccc;
	}

	.logout-btn {
		margin: 50rpx 30rpx;
		padding: 25rpx;
		background-color: #fff;
		color: #ff6b35;
		text-align: center;
		font-size: 28rpx;
		border-radius: 8rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}
</style>
