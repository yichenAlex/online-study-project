<template>
	<view class="learning-center">
		<!-- 学习统计卡片 -->
		<view class="stats-cards">
			<view class="stat-card">
				<text class="stat-icon">📚</text>
				<view class="stat-info">
					<text class="stat-value">{{ stats.enrolledCourses }}</text>
					<text class="stat-label">已学课程</text>
				</view>
			</view>
			<view class="stat-card">
				<text class="stat-icon">⏱️</text>
				<view class="stat-info">
					<text class="stat-value">{{ stats.learningHours }}</text>
					<text class="stat-label">学习时长</text>
				</view>
			</view>
			<view class="stat-card">
				<text class="stat-icon">✅</text>
				<view class="stat-info">
					<text class="stat-value">{{ stats.completedLessons }}</text>
					<text class="stat-label">完成课时</text>
				</view>
			</view>
			<view class="stat-card">
				<text class="stat-icon">🏆</text>
				<view class="stat-info">
					<text class="stat-value">{{ stats.points }}</text>
					<text class="stat-label">学习积分</text>
				</view>
			</view>
		</view>

		<!-- 学习进度 -->
		<view class="progress-section">
			<view class="section-header">
				<text class="section-title">学习进度</text>
				<text class="more-text" @click="goAllCourses">查看全部</text>
			</view>
			<view class="progress-list">
				<view class="progress-item" v-for="(course, index) in learningCourses" :key="index" @click="goCourseDetail(course.id)">
					<image :src="course.cover" mode="aspectFill" style="width: 100rpx; height: 100rpx; border-radius: 8rpx;"></image>
					<view class="course-progress">
						<text class="course-title">{{ course.title }}</text>
						<view class="progress-info">
							<text class="progress-text">{{ course.progress }}%</text>
							<view class="progress-bar">
								<view class="progress-bg"></view>
								<view class="progress-current" :style="{ width: course.progress + '%' }"></view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 最近学习 -->
		<view class="recent-section">
			<view class="section-header">
				<text class="section-title">最近学习</text>
			</view>
			<view class="recent-list">
				<view class="recent-item" v-for="(item, index) in recentLearning" :key="index" @click="goLesson(item.courseId, item.lessonId)">
					<image :src="item.cover" mode="aspectFill" style="width: 120rpx; height: 80rpx; border-radius: 8rpx;"></image>
					<view class="recent-info">
						<text class="course-title">{{ item.courseTitle }}</text>
						<text class="lesson-title">{{ item.lessonTitle }}</text>
						<text class="study-time">{{ item.studyTime }}</text>
					</view>
					<text class="continue-btn" @click.stop="goLesson(item.courseId, item.lessonId)">继续学习</text>
				</view>
			</view>
		</view>

		<!-- 学习记录 -->
		<view class="record-section">
			<view class="section-header">
				<text class="section-title">学习记录</text>
			</view>
			<view class="record-list">
				<view class="record-item" v-for="(record, index) in learningRecords" :key="index">
					<text class="record-date">{{ record.date }}</text>
					<text class="record-content">{{ record.content }}</text>
					<text class="record-points">+{{ record.points }}分</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 学习统计数据
				stats: {
					enrolledCourses: 5,
					learningHours: 12.5,
					completedLessons: 32,
					points: 1250
				},
				// 学习中的课程
				learningCourses: [
					{
						id: 1,
						title: '小学数学基础课程',
						cover: '/static/demo/cover/1.png',
						progress: 60
					},
					{
						id: 2,
						title: '初中英语语法精讲',
						cover: '/static/demo/cover/2.png',
						progress: 35
					},
					{
						id: 3,
						title: '高中物理实验课',
						cover: '/static/demo/cover/3.png',
						progress: 15
					}
				],
				// 最近学习记录
				recentLearning: [
					{
						courseId: 1,
						lessonId: 3,
						cover: '/static/demo/cover/1.png',
						courseTitle: '小学数学基础课程',
						lessonTitle: '1.3 数的读写',
						studyTime: '今天 14:30'
					},
					{
						courseId: 2,
						lessonId: 2,
						cover: '/static/demo/cover/2.png',
						courseTitle: '初中英语语法精讲',
						lessonTitle: '2.2 动词时态',
						studyTime: '昨天 19:45'
					},
					{
						courseId: 3,
						lessonId: 1,
						cover: '/static/demo/cover/3.png',
						courseTitle: '高中物理实验课',
						lessonTitle: '3.1 力学实验基础',
						studyTime: '昨天 16:20'
					}
				],
				// 学习记录
				learningRecords: [
					{
						date: '今天',
						content: '完成了"1.3 数的读写"课时学习',
						points: 50
					},
					{
						date: '昨天',
						content: '完成了"2.2 动词时态"课时学习',
						points: 60
					},
					{
						date: '昨天',
						content: '完成了"3.1 力学实验基础"课时学习',
						points: 70
					},
					{
						date: '3天前',
						content: '完成了"2.1 名词和冠词"课时学习',
						points: 55
					}
				]
			}
		},
		methods: {
			// 跳转到课程详情
			goCourseDetail(id) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${id}`
				});
			},
			// 继续学习课程
			goLesson(courseId, lessonId) {
				uni.navigateTo({
					url: `/pages/course/play?id=${courseId}&lessonId=${lessonId}`
				});
			},
			// 查看全部课程
			goAllCourses() {
				uni.navigateTo({
					url: `/pages/order/list`
				});
			}
		},
		onLoad() {
			// 这里可以添加加载用户学习数据的逻辑
			this.loadUserLearningData();
		},
		onShow() {
			// 每次显示页面时刷新数据
			this.loadUserLearningData();
		}
	}
</script>

<style scoped>
	.learning-center {
		background-color: #f5f5f5;
		min-height: 100vh;
		padding: 20rpx;
	}

	.stats-cards {
		display: flex;
		justify-content: space-between;
		margin-bottom: 20rpx;
	}

	.stat-card {
		width: 23%;
		background-color: #fff;
		border-radius: 12rpx;
		padding: 20rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.stat-icon {
		font-size: 48rpx;
		margin-bottom: 10rpx;
	}

	.stat-info {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.stat-value {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.stat-label {
		font-size: 24rpx;
		color: #999;
		margin-top: 4rpx;
	}

	.progress-section, .recent-section, .record-section {
		background-color: #fff;
		border-radius: 12rpx;
		padding: 20rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.more-text {
		font-size: 26rpx;
		color: #999;
	}

	.progress-list {
		margin-top: 20rpx;
	}

	.progress-item {
		display: flex;
		margin-bottom: 20rpx;
	}

	.course-progress {
		flex: 1;
		margin-left: 16rpx;
	}

	.course-title {
		font-size: 28rpx;
		color: #333;
		margin-bottom: 10rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
		overflow: hidden;
	}

	.progress-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.progress-text {
		font-size: 24rpx;
		color: #ff6b35;
		margin-right: 20rpx;
	}

	.progress-bar {
		flex: 1;
		height: 10rpx;
		background-color: #f5f5f5;
		border-radius: 5rpx;
		position: relative;
	}

	.progress-bg {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: #e0e0e0;
		border-radius: 5rpx;
	}

	.progress-current {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		background-color: #ff6b35;
		border-radius: 5rpx;
	}

	.recent-list {
		margin-top: 20rpx;
	}

	.recent-item {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.recent-info {
		flex: 1;
		margin-left: 16rpx;
	}

	.lesson-title {
		font-size: 26rpx;
		color: #666;
		margin-top: 6rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
		overflow: hidden;
	}

	.study-time {
		font-size: 24rpx;
		color: #999;
		margin-top: 6rpx;
	}

	.continue-btn {
		padding: 12rpx 24rpx;
		background-color: #ff6b35;
		color: #fff;
		border-radius: 8rpx;
		font-size: 24rpx;
	}

	.record-list {
		margin-top: 20rpx;
	}

	.record-item {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.record-date {
		width: 100rpx;
		font-size: 26rpx;
		color: #999;
	}

	.record-content {
		flex: 1;
		font-size: 28rpx;
		color: #333;
		margin-left: 20rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1;
		overflow: hidden;
	}

	.record-points {
		font-size: 26rpx;
		color: #52c41a;
		margin-left: 20rpx;
	}
</style>
