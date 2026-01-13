<template>
	<view class="course-play">
		<!-- 视频播放器 -->
		<view class="video-container">
			<video 
				:src="currentLesson.videoUrl" 
				:controls="true" 
				:autoplay="true" 
				style="width: 100%; height: 300rpx;"
				@timeupdate="onTimeUpdate"
				@ended="onVideoEnded"
			></video>
			<view class="video-info">
				<text class="lesson-title">{{ currentLesson.title }}</text>
				<view class="video-controls">
					<text class="control-btn" @click="toggleFullScreen">📺</text>
					<text class="control-btn" @click="togglePlay">⏯️</text>
					<text class="control-btn" @click="showCourseOutline">📋</text>
				</view>
			</view>
			<view class="progress-bar">
				<text class="current-time">{{ formatTime(currentTime) }}</text>
				<view class="progress-container">
					<view class="progress-bg"></view>
					<view class="progress-current" :style="{ width: progressPercentage + '%' }"></view>
				</view>
				<text class="total-time">{{ formatTime(duration) }}</text>
			</view>
		</view>

		<!-- 课程内容 -->
		<view class="course-content" v-show="!showOutline">
			<view class="lesson-info">
				<text class="lesson-number">第{{ currentLessonIndex + 1 }}课时 / 共{{ totalLessons }}课时</text>
			</view>
			<view class="lesson-content">
				<rich-text :nodes="currentLesson.content"></rich-text>
			</view>
			
			<!-- 课前预习 -->
			<view class="pre-study" v-if="currentLesson.preStudy">
				<text class="section-title">课前预习</text>
				<text class="pre-study-content">{{ currentLesson.preStudy }}</text>
			</view>
			
			<!-- 课后练习 -->
			<view class="post-study" v-if="currentLesson.postStudy">
				<text class="section-title">课后练习</text>
				<text class="post-study-content">{{ currentLesson.postStudy }}</text>
				<view class="btn btn-primary" @click="goExercise">开始练习</view>
			</view>
			
			<!-- 课程导航 -->
			<view class="lesson-nav">
				<view class="prev-lesson" v-if="currentLessonIndex > 0" @click="navigateLesson(-1)">
					<text class="iconfont icon-arrow-left"></text>
					<text>上一课</text>
				</view>
				<view class="next-lesson" v-if="currentLessonIndex < totalLessons - 1" @click="navigateLesson(1)">
					<text>下一课</text>
					<text class="iconfont icon-arrow-right"></text>
				</view>
			</view>
		</view>

		<!-- 课程大纲 -->
		<view class="course-outline" v-show="showOutline">
			<view class="outline-header">
				<text class="outline-title">课程大纲</text>
				<text class="close-btn" @click="showOutline = false">✕</text>
			</view>
			<scroll-view scroll-y="true" style="height: calc(100vh - 400rpx);">
				<view class="chapter" v-for="(chapter, chapterIndex) in course.chapters" :key="chapterIndex">
					<view class="chapter-title">{{ chapter.title }}</view>
					<view class="lesson-list">
						<view 
							class="lesson-item" 
							:class="{ 
								'active': currentLesson.id === lesson.id,
								'completed': lesson.completed
							}" 
							v-for="(lesson, lessonIndex) in chapter.lessons" 
							:key="lessonIndex" 
							@click="playLesson(lesson.id)"
						>
							<text class="lesson-icon">
								{{ lesson.completed ? '✅' : (currentLesson.id === lesson.id ? '▶️' : '📹') }}
							</text>
							<text class="lesson-title">{{ lesson.title }}</text>
							<text class="lesson-duration">{{ lesson.duration }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 底部操作栏 -->
		<view class="bottom-bar">
			<view class="bar-item" @click="showCourseOutline">
				<text class="iconfont icon-list"></text>
				<text>课程大纲</text>
			</view>
			<view class="bar-item" @click="togglePlay">
				<text class="iconfont icon-play"></text>
				<text>播放/暂停</text>
			</view>
			<view class="bar-item" @click="goBack">
				<text class="iconfont icon-back"></text>
				<text>返回</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 当前课程ID和课时ID
				courseId: '',
				currentLessonId: '',
				// 课程数据
				course: {
					id: 1,
					title: '小学数学基础课程',
					chapters: [
						{
							title: '第一章：整数的认识',
							lessons: [
								{
									id: 1,
									title: '1.1 数字的认识',
									duration: '15:30',
									videoUrl: 'https://example.com/video1.mp4',
									content: '<p>本节课我们将学习数字的认识，包括0-9的数字写法和读法。</p><p>通过生动的例子和互动练习，帮助大家掌握数字的基本概念。</p>',
									preStudy: '请提前准备好纸笔，熟悉0-9的数字写法。',
									postStudy: '完成课本第10页的练习题，巩固今天学习的内容。',
									completed: true,
									progress: 100
								},
								{
									id: 2,
									title: '1.2 数的大小比较',
									duration: '12:45',
									videoUrl: 'https://example.com/video2.mp4',
									content: '<p>本节课我们将学习数的大小比较方法，包括大于、小于和等于的概念。</p><p>通过实际例子，帮助大家掌握数的大小比较技巧。</p>',
									preStudy: '复习上节课学习的数字认识内容。',
									postStudy: '完成课本第15页的练习题。',
									completed: false,
									progress: 0
								},
								{
									id: 3,
									title: '1.3 数的读写',
									duration: '10:20',
									videoUrl: 'https://example.com/video3.mp4',
									content: '<p>本节课我们将学习数的读写方法，包括两位数和三位数的读写。</p><p>通过练习，帮助大家掌握数的读写技巧。</p>',
									preStudy: '复习数的大小比较内容。',
									postStudy: '完成课本第20页的练习题。',
									completed: false,
									progress: 0
								}
							]
						},
						{
							title: '第二章：整数的运算',
							lessons: [
								{
									id: 4,
									title: '2.1 加法的意义',
									duration: '18:10',
									videoUrl: 'https://example.com/video4.mp4',
									content: '<p>本节课我们将学习加法的意义和运算方法。</p><p>通过实际例子，帮助大家掌握加法运算技巧。</p>',
									preStudy: '复习数的读写内容。',
									postStudy: '完成课本第25页的练习题。',
									completed: false,
									progress: 0
								},
								{
									id: 5,
									title: '2.2 减法的意义',
									duration: '16:45',
									videoUrl: 'https://example.com/video5.mp4',
									content: '<p>本节课我们将学习减法的意义和运算方法。</p><p>通过实际例子，帮助大家掌握减法运算技巧。</p>',
									preStudy: '复习加法的意义和运算方法。',
									postStudy: '完成课本第30页的练习题。',
									completed: false,
									progress: 0
								}
							]
						}
					]
				},
				// 当前课时
				currentLesson: {},
				// 当前课时索引
				currentLessonIndex: 0,
				// 总课时数
				totalLessons: 0,
				// 播放状态
				isPlaying: true,
				// 全屏状态
				isFullScreen: false,
				// 是否显示课程大纲
				showOutline: false,
				// 视频进度
				currentTime: 0,
				duration: 930, // 15:30 秒
				progressPercentage: 0
			}
		},
		computed: {
			// 获取所有课时列表
			allLessons() {
				let lessons = [];
				this.course.chapters.forEach(chapter => {
					lessons = lessons.concat(chapter.lessons);
				});
				return lessons;
			}
		},
		methods: {
			// 格式化时间
			formatTime(seconds) {
				const mins = Math.floor(seconds / 60);
				const secs = Math.floor(seconds % 60);
				return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
			},
			// 获取当前课时
			getCurrentLesson() {
				let lessons = this.allLessons;
				if (this.currentLessonId) {
					return lessons.find(lesson => lesson.id === parseInt(this.currentLessonId));
				} else {
					// 默认播放第一个课时
					return lessons[0];
				}
			},
			// 播放指定课时
			playLesson(lessonId) {
				this.currentLessonId = lessonId;
				this.currentLesson = this.getCurrentLesson();
				this.currentLessonIndex = this.allLessons.findIndex(lesson => lesson.id === parseInt(lessonId));
				this.showOutline = false;
				// 更新学习进度
				this.updateLearningProgress(lessonId);
			},
			// 切换播放/暂停
			togglePlay() {
				this.isPlaying = !this.isPlaying;
				// 这里可以调用视频组件的播放/暂停方法
			},
			// 切换全屏
			toggleFullScreen() {
				this.isFullScreen = !this.isFullScreen;
				// 这里可以调用视频组件的全屏方法
			},
			// 显示课程大纲
			showCourseOutline() {
				this.showOutline = !this.showOutline;
			},
			// 跳转到上一课/下一课
			navigateLesson(direction) {
				let nextIndex = this.currentLessonIndex + direction;
				if (nextIndex >= 0 && nextIndex < this.totalLessons) {
					const nextLesson = this.allLessons[nextIndex];
					this.playLesson(nextLesson.id);
				}
			},
			// 视频播放时间更新
			onTimeUpdate(e) {
				this.currentTime = e.detail.currentTime;
				this.progressPercentage = (this.currentTime / this.duration) * 100;
				// 定期保存学习进度
				if (Math.floor(this.currentTime) % 10 === 0) {
					this.saveLearningProgress();
				}
			},
			// 视频播放结束
			onVideoEnded() {
				// 标记当前课时为已完成
				this.currentLesson.completed = true;
				this.currentLesson.progress = 100;
				// 保存学习进度
				this.saveLearningProgress();
				// 自动播放下一课
				if (this.currentLessonIndex < this.totalLessons - 1) {
					this.navigateLesson(1);
				}
			},
			// 更新学习进度
			updateLearningProgress(lessonId) {
				// 这里可以调用API更新服务器上的学习进度
				console.log('更新学习进度:', lessonId, this.currentTime);
			},
			// 保存学习进度
			saveLearningProgress() {
				// 这里可以调用API保存学习进度到服务器
				console.log('保存学习进度:', this.currentLessonId, this.currentTime, this.progressPercentage);
				// 同时保存到本地存储
				uni.setStorageSync(`course_${this.courseId}_lesson_${this.currentLessonId}_progress`, {
					currentTime: this.currentTime,
					progressPercentage: this.progressPercentage,
					updatedAt: new Date().getTime()
				});
			},
			// 加载学习进度
			loadLearningProgress() {
				const savedProgress = uni.getStorageSync(`course_${this.courseId}_lesson_${this.currentLessonId}_progress`);
				if (savedProgress) {
					this.currentTime = savedProgress.currentTime;
					this.progressPercentage = savedProgress.progressPercentage;
				}
			},
			// 开始练习
			goExercise() {
				uni.navigateTo({
					url: `/pages/exercise/index?courseId=${this.courseId}&lessonId=${this.currentLessonId}`
				});
			},
			// 返回上一页
			goBack() {
				uni.navigateBack();
			}
		},
		onLoad(options) {
			// 获取课程ID和课时ID
			if (options.id) {
				this.courseId = options.id;
			}
			if (options.lessonId) {
				this.currentLessonId = options.lessonId;
			}
			
			// 初始化课程数据
			this.totalLessons = this.allLessons.length;
			this.currentLesson = this.getCurrentLesson();
			this.currentLessonIndex = this.allLessons.findIndex(lesson => lesson.id === parseInt(this.currentLessonId || this.currentLesson.id));
			
			// 加载学习进度
			this.loadLearningProgress();
		}
	}
</script>

<style scoped>
	.course-play {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.video-container {
		background-color: #000;
	}

	.video-info {
		padding: 20rpx;
		background-color: #fff;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.lesson-title {
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
		flex: 1;
	}

	.video-controls {
		display: flex;
		gap: 20rpx;
	}

	.control-btn {
		font-size: 32rpx;
	}

	.progress-bar {
		display: flex;
		align-items: center;
		padding: 10rpx 20rpx;
		background-color: #fff;
	}

	.current-time, .total-time {
		font-size: 24rpx;
		color: #666;
		width: 80rpx;
		text-align: center;
	}

	.progress-container {
		flex: 1;
		height: 8rpx;
		background-color: #f0f0f0;
		border-radius: 4rpx;
		margin: 0 20rpx;
		position: relative;
	}

	.progress-bg {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: #e0e0e0;
		border-radius: 4rpx;
	}

	.progress-current {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		background-color: #ff6b35;
		border-radius: 4rpx;
	}

	.course-content {
		padding: 20rpx;
		background-color: #fff;
	}

	.lesson-info {
		margin-bottom: 20rpx;
	}

	.lesson-number {
		font-size: 26rpx;
		color: #999;
	}

	.lesson-content {
		font-size: 28rpx;
		color: #333;
		line-height: 48rpx;
		margin-bottom: 30rpx;
	}

	.pre-study, .post-study {
		margin-bottom: 30rpx;
		padding: 20rpx;
		background-color: #f5f5f5;
		border-radius: 8rpx;
	}

	.section-title {
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
		margin-bottom: 16rpx;
		display: block;
	}

	.pre-study-content, .post-study-content {
		font-size: 28rpx;
		color: #666;
		line-height: 48rpx;
	}

	.course-outline {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: #fff;
		z-index: 1000;
	}

	.outline-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx;
		border-bottom: 1rpx solid #eee;
	}

	.outline-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.close-btn {
		font-size: 36rpx;
	}

	.chapter {
		margin-bottom: 20rpx;
	}

	.chapter-title {
		padding: 20rpx;
		font-size: 30rpx;
		font-weight: 500;
		color: #333;
		background-color: #f5f5f5;
	}

	.lesson-list {
		padding: 0 20rpx;
	}

	.lesson-item {
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.lesson-item.active {
		background-color: #fff9f5;
	}

	.lesson-item.completed .lesson-title {
		color: #52c41a;
	}

	.lesson-icon {
		margin-right: 16rpx;
		font-size: 28rpx;
	}

	.lesson-title {
		flex: 1;
		font-size: 28rpx;
		color: #333;
	}

	.lesson-duration {
		font-size: 24rpx;
		color: #999;
	}

	.lesson-nav {
		display: flex;
		justify-content: space-between;
		margin-top: 30rpx;
	}

	.prev-lesson, .next-lesson {
		padding: 20rpx 40rpx;
		background-color: #f5f5f5;
		border-radius: 8rpx;
		font-size: 28rpx;
		color: #333;
	}

	.bottom-bar {
		display: flex;
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		background-color: #fff;
		border-top: 1rpx solid #eee;
		padding: 10rpx 0;
	}

	.bar-item {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 10rpx 0;
		font-size: 24rpx;
		color: #666;
	}

	.bar-item .iconfont {
		font-size: 36rpx;
		margin-bottom: 8rpx;
	}

	.empty-state {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
	}
</style>