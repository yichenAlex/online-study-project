<template>
	<view class="collection-list">
		<!-- 收藏列表 -->
		<view class="collection-container">
			<view class="collection-item" v-for="item in collections" :key="item.id">
				<!-- 课程信息 -->
				<view class="course-info" @click="goCourseDetail(item.courseId)">
					<image :src="item.course.cover" mode="aspectFill" style="width: 150rpx; height: 100rpx; border-radius: 8rpx;"></image>
					<view class="course-details">
						<text class="course-title">{{ item.course.title }}</text>
						<view class="course-meta">
							<text class="course-teacher">{{ item.course.teacher }}</text>
							<text class="course-price">{{ item.course.price === '0.00' ? '免费' : '¥' + item.course.price }}</text>
						</view>
						<text class="collection-time">收藏于 {{ item.collectionTime }}</text>
					</view>
				</view>

				<!-- 操作按钮 -->
				<view class="collection-actions">
					<view class="action-btn remove" @click="removeCollection(item.id)">取消收藏</view>
					<view class="action-btn buy" v-if="!item.isPurchased && item.course.price !== '0.00'" @click="buyCourse(item.courseId)">立即购买</view>
					<view class="action-btn study" v-if="item.isPurchased || item.course.price === '0.00'" @click="goCourseDetail(item.courseId)">开始学习</view>
				</view>
			</view>

			<!-- 空状态 -->
			<view class="empty-state" v-if="collections.length === 0">
				<text class="empty-text">暂无收藏</text>
				<text class="empty-subtext">去发现更多精彩课程吧！</text>
				<view class="btn btn-primary" @click="goCourseList">去选课</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 收藏列表数据
				collections: [
					{
						id: 1,
						courseId: 1,
						collectionTime: '2024-05-10',
						isPurchased: true,
						course: {
							id: 1,
							title: '小学数学基础课程',
							cover: '/static/demo/cover/1.png',
							teacher: '张老师',
							price: '99.00',
							students: 1234
						}
					},
					{
						id: 2,
						courseId: 4,
						collectionTime: '2024-05-12',
						isPurchased: false,
						course: {
							id: 4,
							title: '小学语文阅读提升',
							cover: '/static/demo/cover/4.png',
							teacher: '刘老师',
							price: '89.00',
							students: 987
						}
					},
					{
						id: 3,
						courseId: 5,
						collectionTime: '2024-05-13',
						isPurchased: false,
						course: {
							id: 5,
							title: '初中化学方程式讲解',
							cover: '/static/demo/cover/2.png',
							teacher: '赵老师',
							price: '119.00',
							students: 765
						}
					},
					{
						id: 4,
						courseId: 6,
						collectionTime: '2024-05-14',
						isPurchased: false,
						course: {
							id: 6,
							title: '高中数学函数专题',
							cover: '/static/demo/cover/3.png',
							teacher: '钱老师',
							price: '149.00',
							students: 1023
						}
					}
				]
			}
		},
		methods: {
			// 取消收藏
			removeCollection(collectionId) {
				uni.showModal({
					title: '取消收藏',
					content: '您确定要取消收藏该课程吗？',
					confirmText: '确定取消',
					cancelText: '再想想',
					success: (res) => {
						if (res.confirm) {
							// 模拟取消收藏
							this.collections = this.collections.filter(item => item.id !== collectionId);
							uni.showToast({
								title: '已取消收藏',
								icon: 'success'
							});
						}
					}
				});
			},
			// 购买课程
			buyCourse(courseId) {
				// 跳转到课程详情页购买
				uni.navigateTo({
					url: `/pages/course/detail?id=${courseId}`
				});
			},
			// 跳转到课程详情
			goCourseDetail(courseId) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${courseId}`
				});
			},
			// 跳转到课程列表
			goCourseList() {
				uni.navigateTo({
					url: '/pages/course/category'
				});
			}
		},
		onLoad() {
			// 这里可以添加加载收藏列表的逻辑
			this.loadCollections();
		}
	}
</script>

<style scoped>
	.collection-list {
		background-color: #f5f5f5;
		min-height: 100vh;
		padding: 20rpx;
	}

	.collection-container {
		background-color: #fff;
		border-radius: 12rpx;
		overflow: hidden;
	}

	.collection-item {
		padding: 20rpx;
		border-bottom: 1rpx solid #eee;
	}

	.collection-item:last-child {
		border-bottom: none;
	}

	.course-info {
		display: flex;
		align-items: flex-start;
	}

	.course-details {
		flex: 1;
		margin-left: 20rpx;
	}

	.course-title {
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
		line-height: 40rpx;
	}

	.course-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: 10rpx 0;
	}

	.course-teacher {
		font-size: 24rpx;
		color: #999;
	}

	.course-price {
		font-size: 28rpx;
		font-weight: bold;
		color: #ff6b35;
	}

	.collection-time {
		font-size: 22rpx;
		color: #999;
	}

	.collection-actions {
		display: flex;
		justify-content: flex-end;
		margin-top: 20rpx;
	}

	.action-btn {
		padding: 12rpx 24rpx;
		margin-left: 20rpx;
		font-size: 26rpx;
		border-radius: 8rpx;
	}

	.action-btn.remove {
		color: #999;
		border: 1rpx solid #ddd;
	}

	.action-btn.buy {
		color: #fff;
		background-color: #ff6b35;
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

	.empty-text {
		font-size: 32rpx;
		display: block;
		margin-bottom: 20rpx;
	}

	.empty-subtext {
		font-size: 28rpx;
		display: block;
		margin-bottom: 40rpx;
	}

	.btn {
		padding: 20rpx 60rpx;
		border-radius: 8rpx;
		font-size: 28rpx;
		font-weight: 500;
		display: inline-block;
	}

	.btn-primary {
		color: #fff;
		background-color: #ff6b35;
	}
</style>