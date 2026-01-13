<template>
	<view class="course-detail">
		<!-- 课程封面和基本信息 -->
		<view class="course-header">
			<image :src="course.cover" mode="aspectFill" style="width: 100%; height: 300rpx;"></image>
			<view class="course-info">
				<text class="course-title">{{ course.title }}</text>
				<view class="course-meta">
					<text class="course-tag">{{ course.grade }}</text>
					<text class="course-tag">{{ course.subject }}</text>
					<text class="course-tag">{{ course.type }}</text>
				</view>
				<view class="course-stats">
					<text class="stat-item">{{ course.students }}人学习</text>
					<text class="stat-item">{{ course.lessons }}课时</text>
					<text class="stat-item">{{ course.rating }}分</text>
				</view>
			</view>
		</view>

		<!-- 价格和购买按钮 -->
		<view class="buy-section">
			<view class="price-info">
				<text class="current-price" v-if="course.price !== '0.00'">¥{{ course.price }}</text>
				<text class="current-price free" v-else>免费</text>
				<text class="original-price" v-if="course.t_price && course.price !== course.t_price">¥{{ course.t_price }}</text>
			</view>
			<view class="action-buttons">
				<view class="btn btn-primary" @click="buyCourse" v-if="!isPurchased && course.price !== '0.00'">立即购买</view>
				<view class="btn btn-success" @click="startLearning" v-else>开始学习</view>
				<view class="btn btn-default" @click="addToCollection">
					<text class="iconfont" :class="{ 'icon-collect': isCollected, 'icon-collect-outline': !isCollected }"></text>
					收藏
				</view>
			</view>
		</view>

		<!-- 课程内容标签页 -->
		<view class="tab-bar">
			<view class="tab-item" :class="{ active: activeTab === 'intro' }" @click="activeTab = 'intro'">课程介绍</view>
			<view class="tab-item" :class="{ active: activeTab === 'outline' }" @click="activeTab = 'outline'">课程目录</view>
			<view class="tab-item" :class="{ active: activeTab === 'teacher' }" @click="activeTab = 'teacher'">授课老师</view>
			<view class="tab-item" :class="{ active: activeTab === 'reviews' }" @click="activeTab = 'reviews'">学员评价</view>
		</view>

		<!-- 标签页内容 -->
		<view class="tab-content">
			<!-- 课程介绍 -->
			<view class="tab-pane" v-if="activeTab === 'intro'">
				<view class="intro-content" v-html="course.intro"></view>
				<view class="course-features">
					<view class="feature-item">
						<text class="feature-icon">📚</text>
						<text class="feature-text">专业教材</text>
					</view>
					<view class="feature-item">
						<text class="feature-icon">🎥</text>
						<text class="feature-text">高清视频</text>
					</view>
					<view class="feature-item">
						<text class="feature-icon">👨‍🏫</text>
						<text class="feature-text">名师授课</text>
					</view>
					<view class="feature-item">
						<text class="feature-icon">📝</text>
						<text class="feature-text">课后练习</text>
					</view>
				</view>
			</view>

			<!-- 课程目录 -->
			<view class="tab-pane" v-if="activeTab === 'outline'">
				<view class="chapter" v-for="(chapter, index) in course.chapters" :key="index">
					<view class="chapter-title" @click="chapter.expanded = !chapter.expanded">
						<text class="iconfont" :class="{ 'icon-arrow-down': chapter.expanded, 'icon-arrow-right': !chapter.expanded }"></text>
						<text>{{ chapter.title }}</text>
						<text class="lesson-count">({{ chapter.lessons.length }}课时)</text>
					</view>
					<view class="lesson-list" v-if="chapter.expanded">
						<view class="lesson-item" v-for="(lesson, lessonIndex) in chapter.lessons" :key="lessonIndex" @click="playLesson(lesson.id)">
							<text class="lesson-icon">🎬</text>
							<text class="lesson-title">{{ lesson.title }}</text>
							<text class="lesson-duration">{{ lesson.duration }}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 授课老师 -->
			<view class="tab-pane" v-if="activeTab === 'teacher'">
				<view class="teacher-info">
					<image :src="course.teacher.avatar" mode="aspectFill" style="width: 120rpx; height: 120rpx; border-radius: 50%;"></image>
					<view class="teacher-details">
						<text class="teacher-name">{{ course.teacher.name }}</text>
						<text class="teacher-title">{{ course.teacher.title }}</text>
						<text class="teacher-experience">{{ course.teacher.experience }}</text>
					</view>
				</view>
				<view class="teacher-intro" v-html="course.teacher.intro"></view>
			</view>

			<!-- 学员评价 -->
			<view class="tab-pane" v-if="activeTab === 'reviews'">
				<view class="review-item" v-for="(review, index) in course.reviews" :key="index">
					<view class="review-header">
						<text class="reviewer-name">{{ review.user }}</text>
						<text class="review-rating">{{ getRatingStars(review.rating) }}</text>
						<text class="review-time">{{ review.time }}</text>
					</view>
					<text class="review-content">{{ review.content }}</text>
					<image :src="review.image" mode="aspectFill" style="width: 120rpx; height: 120rpx; border-radius: 8rpx; margin-top: 10rpx;" v-if="review.image"></image>
				</view>
				<view class="more-reviews" v-if="course.reviews.length > 3">查看更多评价</view>
			</view>
		</view>

		<!-- 底部购买栏 -->
		<view class="bottom-buy-bar">
			<view class="price">
				<text class="current-price" v-if="course.price !== '0.00'">¥{{ course.price }}</text>
				<text class="current-price free" v-else>免费</text>
			</view>
			<view class="buy-btn" @click="buyCourse" v-if="!isPurchased && course.price !== '0.00'">立即购买</view>
			<view class="buy-btn success" @click="startLearning" v-else>开始学习</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 当前课程ID
				courseId: '',
				// 课程数据
				course: {
					id: 1,
					title: '小学数学基础课程',
					cover: '/static/demo/cover/1.png',
					grade: '小学',
					subject: '数学',
					type: '视频课程',
					price: '99.00',
					t_price: '199.00',
					students: 1234,
					lessons: 24,
					rating: 4.8,
					intro: '<p>本课程涵盖小学数学基础知识，包括加减乘除、分数、小数、几何图形等内容，通过生动有趣的讲解和实例，帮助学生建立扎实的数学基础。</p><p>课程由经验丰富的小学数学教师授课，采用互动式教学方法，让学生在轻松愉快的氛围中学习数学。</p>',
					chapters: [
						{
							title: '第一章：整数的认识',
							expanded: true,
							lessons: [
								{ id: 1, title: '1.1 数字的认识', duration: '15:30' },
								{ id: 2, title: '1.2 数的大小比较', duration: '12:45' },
								{ id: 3, title: '1.3 数的读写', duration: '10:20' }
							]
						},
						{
							title: '第二章：整数的运算',
							expanded: false,
							lessons: [
								{ id: 4, title: '2.1 加法的意义', duration: '18:10' },
								{ id: 5, title: '2.2 减法的意义', duration: '16:45' }
							]
						}
					],
					teacher: {
						name: '张老师',
						title: '小学数学高级教师',
						experience: '10年教学经验',
						avatar: '/static/demo/cover/3.png',
						intro: '<p>张老师，小学数学高级教师，拥有10年教学经验，曾获"市级优秀教师"称号。</p><p>教学风格生动活泼，善于将抽象的数学概念转化为直观易懂的实例，深受学生和家长的喜爱。</p>'
					},
					reviews: [
						{
							user: '小明妈妈',
							rating: 5,
							time: '2024-05-10',
							content: '课程非常好，孩子很喜欢，老师讲得很清楚，数学成绩有明显提高。',
							image: ''
						},
						{
							user: '小红爸爸',
							rating: 4,
							time: '2024-05-08',
							content: '老师讲得不错，就是课程更新有点慢，希望能加快更新速度。',
							image: ''
						},
						{
							user: '小李同学',
							rating: 5,
							time: '2024-05-05',
							content: '我很喜欢这个课程，老师讲得很有趣，我现在越来越喜欢数学了！',
							image: ''
						}
					]
				},
				// 标签页状态
				activeTab: 'intro',
				// 是否已购买
				isPurchased: false,
				// 是否已收藏
				isCollected: false
			}
		},
		methods: {
			// 获取星级评分
			getRatingStars(rating) {
				let stars = '';
				for (let i = 0; i < 5; i++) {
					stars += i < Math.floor(rating) ? '⭐' : '☆';
				}
				return stars;
			},
			// 购买课程
			buyCourse() {
				// 这里可以添加购买逻辑，调用支付API
				uni.showModal({
					title: '购买确认',
					content: `您确定要购买课程"${this.course.title}"吗？价格：¥${this.course.price}`,
					confirmText: '确定购买',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							// 模拟购买成功
							uni.showToast({
								title: '购买成功',
								icon: 'success'
							});
							this.isPurchased = true;
						}
					}
				});
			},
			// 开始学习
			startLearning() {
				uni.navigateTo({
					url: `/pages/course/play?id=${this.course.id}`
				});
			},
			// 添加到收藏
			addToCollection() {
				this.isCollected = !this.isCollected;
				uni.showToast({
					title: this.isCollected ? '收藏成功' : '取消收藏',
					icon: 'success'
				});
			},
			// 播放课时
			playLesson(lessonId) {
				if (this.isPurchased || this.course.price === '0.00') {
					uni.navigateTo({
						url: `/pages/course/play?id=${this.course.id}&lessonId=${lessonId}`
					});
				} else {
					uni.showModal({
						title: '提示',
						content: '请先购买课程',
						confirmText: '去购买',
						cancelText: '取消',
						success: (res) => {
							if (res.confirm) {
								this.buyCourse();
							}
						}
					});
				}
			}
		},
		onLoad(options) {
			// 获取课程ID
			if (options.id) {
				this.courseId = options.id;
				// 这里可以根据ID从服务器获取课程数据
				// this.getCourseDetail();
			}
		}
	}
</script>

<style scoped>
	.course-detail {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.course-header {
		background-color: #fff;
		margin-bottom: 20rpx;
	}

	.course-info {
		padding: 20rpx;
	}

	.course-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
		margin-bottom: 16rpx;
	}

	.course-meta {
		margin-bottom: 16rpx;
	}

	.course-tag {
		display: inline-block;
		padding: 4rpx 12rpx;
		background-color: #e6f7ff;
		color: #1890ff;
		font-size: 24rpx;
		border-radius: 12rpx;
		margin-right: 12rpx;
		margin-bottom: 8rpx;
	}

	.course-stats {
		display: flex;
		color: #999;
		font-size: 24rpx;
	}

	.stat-item {
		margin-right: 32rpx;
	}

	.buy-section {
		background-color: #fff;
		padding: 20rpx;
		margin-bottom: 20rpx;
	}

	.price-info {
		margin-bottom: 20rpx;
	}

	.current-price {
		font-size: 40rpx;
		font-weight: bold;
		color: #ff6b35;
	}

	.current-price.free {
		color: #52c41a;
	}

	.original-price {
		font-size: 28rpx;
		color: #999;
		text-decoration: line-through;
		margin-left: 16rpx;
	}

	.action-buttons {
		display: flex;
		justify-content: space-between;
	}

	.btn {
		flex: 1;
		padding: 20rpx;
		text-align: center;
		border-radius: 8rpx;
		font-size: 28rpx;
		margin: 0 8rpx;
	}

	.btn-primary {
		background-color: #ff6b35;
		color: #fff;
	}

	.btn-success {
		background-color: #52c41a;
		color: #fff;
	}

	.btn-default {
		background-color: #f5f5f5;
		color: #333;
	}

	.tab-bar {
		display: flex;
		background-color: #fff;
		border-bottom: 1rpx solid #eee;
		margin-bottom: 20rpx;
	}

	.tab-item {
		flex: 1;
		padding: 24rpx 0;
		text-align: center;
		font-size: 28rpx;
		color: #666;
		position: relative;
	}

	.tab-item.active {
		color: #ff6b35;
	}

	.tab-item.active::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 60rpx;
		height: 4rpx;
		background-color: #ff6b35;
	}

	.tab-content {
		background-color: #fff;
		padding: 20rpx;
	}

	.tab-pane {
		min-height: 400rpx;
	}

	.intro-content {
		font-size: 28rpx;
		color: #333;
		line-height: 48rpx;
		margin-bottom: 30rpx;
	}

	.course-features {
		display: flex;
		flex-wrap: wrap;
		margin-top: 30rpx;
	}

	.feature-item {
		width: 50%;
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
	}

	.feature-icon {
		margin-right: 10rpx;
		font-size: 36rpx;
	}

	.feature-text {
		font-size: 28rpx;
		color: #333;
	}

	.chapter {
		margin-bottom: 20rpx;
	}

	.chapter-title {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
		border-bottom: 1rpx solid #eee;
	}

	.lesson-count {
		margin-left: auto;
		font-size: 24rpx;
		color: #999;
	}

	.lesson-list {
		margin-left: 40rpx;
		padding: 10rpx 0;
	}

	.lesson-item {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		font-size: 28rpx;
		color: #333;
	}

	.lesson-icon {
		margin-right: 16rpx;
		font-size: 28rpx;
	}

	.lesson-duration {
		margin-left: auto;
		font-size: 24rpx;
		color: #999;
	}

	.teacher-info {
		display: flex;
		margin-bottom: 30rpx;
	}

	.teacher-details {
		margin-left: 20rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.teacher-name {
		font-size: 32rpx;
		font-weight: 500;
		color: #333;
		margin-bottom: 8rpx;
	}

	.teacher-title {
		font-size: 28rpx;
		color: #666;
		margin-bottom: 8rpx;
	}

	.teacher-experience {
		font-size: 24rpx;
		color: #999;
	}

	.teacher-intro {
		font-size: 28rpx;
		color: #333;
		line-height: 48rpx;
	}

	.review-item {
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.review-header {
		display: flex;
		align-items: center;
		margin-bottom: 10rpx;
	}

	.reviewer-name {
		font-size: 28rpx;
		color: #333;
		margin-right: 20rpx;
	}

	.review-rating {
		font-size: 24rpx;
		margin-right: 20rpx;
	}

	.review-time {
		font-size: 24rpx;
		color: #999;
		margin-left: auto;
	}

	.review-content {
		font-size: 28rpx;
		color: #333;
		line-height: 48rpx;
	}

	.more-reviews {
		text-align: center;
		padding: 20rpx 0;
		color: #1890ff;
		font-size: 28rpx;
	}

	.bottom-buy-bar {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20rpx;
		background-color: #fff;
		border-top: 1rpx solid #eee;
	}

	.bottom-buy-bar .price {
		flex: 1;
	}

	.buy-btn {
		width: 300rpx;
		padding: 20rpx;
		text-align: center;
		background-color: #ff6b35;
		color: #fff;
		border-radius: 8rpx;
		font-size: 28rpx;
	}

	.buy-btn.success {
		background-color: #52c41a;
	}
</style>