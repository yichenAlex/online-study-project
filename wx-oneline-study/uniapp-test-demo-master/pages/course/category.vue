<template>
	<view class="course-category">
		<!-- 筛选条件 -->
		<view class="filter-bar">
			<scroll-view scroll-x="true" class="filter-scroll">
				<view class="filter-item" :class="{ active: selectedGrade === 'all' }" @click="selectedGrade = 'all'">全部年级</view>
				<view class="filter-item" :class="{ active: selectedGrade === grade.value }" v-for="grade in grades" :key="grade.value" @click="selectedGrade = grade.value">{{ grade.label }}</view>
			</scroll-view>
		</view>

		<!-- 分类导航和课程列表 -->
		<view class="content-wrapper">
			<!-- 左侧分类导航 -->
			<view class="category-nav">
				<view class="nav-item" :class="{ active: selectedSubject === subject.id }" v-for="subject in subjects" :key="subject.id" @click="selectedSubject = subject.id">{{ subject.name }}</view>
			</view>

			<!-- 右侧课程列表 -->
			<view class="course-list">
				<view class="course-item" v-for="course in filteredCourses" :key="course.id" @click="goCourseDetail(course.id)">
					<image :src="course.cover" mode="aspectFill" style="width: 200rpx; height: 120rpx; border-radius: 8rpx;"></image>
					<view class="course-info">
						<text class="course-title">{{ course.title }}</text>
						<text class="course-teacher">{{ course.teacher }}</text>
						<view class="course-meta">
							<text class="course-students">{{ course.students }}人学习</text>
							<text class="course-price">{{ course.price === '0.00' ? '免费' : '¥' + course.price }}</text>
						</view>
					</view>
				</view>
				
				<!-- 空状态 -->
				<view class="empty-state" v-if="filteredCourses.length === 0">
					<text class="empty-text">暂无课程</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 年级筛选
				grades: [
					{ label: '小学', value: 'primary' },
					{ label: '初中', value: 'junior' },
					{ label: '高中', value: 'senior' }
				],
				selectedGrade: 'all',
				// 学科分类
				subjects: [
					{ id: 0, name: '全部' },
					{ id: 1, name: '语文' },
					{ id: 2, name: '数学' },
					{ id: 3, name: '英语' },
					{ id: 4, name: '物理' },
					{ id: 5, name: '化学' },
					{ id: 6, name: '生物' },
					{ id: 7, name: '历史' },
					{ id: 8, name: '地理' },
					{ id: 9, name: '政治' }
				],
				selectedSubject: 0,
				// 课程数据
				courses: [
					{
						id: 1,
						title: '小学数学基础课程',
						cover: '/static/demo/cover/1.png',
						price: '99.00',
						teacher: '张老师',
						students: 1234,
						grade: 'primary',
						subjectId: 2
					},
					{
						id: 2,
						title: '初中英语语法精讲',
						cover: '/static/demo/cover/2.png',
						price: '129.00',
						teacher: '李老师',
						students: 892,
						grade: 'junior',
						subjectId: 3
					},
					{
						id: 3,
						title: '高中物理实验课',
						cover: '/static/demo/cover/3.png',
						price: '159.00',
						teacher: '王老师',
						students: 654,
						grade: 'senior',
						subjectId: 4
					},
					{
						id: 4,
						title: '小学语文阅读提升',
						cover: '/static/demo/cover/4.png',
						price: '89.00',
						teacher: '刘老师',
						students: 987,
						grade: 'primary',
						subjectId: 1
					},
					{
						id: 5,
						title: '初中化学方程式讲解',
						cover: '/static/demo/cover/2.png',
						price: '119.00',
						teacher: '赵老师',
						students: 765,
						grade: 'junior',
						subjectId: 5
					},
					{
						id: 6,
						title: '高中数学函数专题',
						cover: '/static/demo/cover/3.png',
						price: '149.00',
						teacher: '钱老师',
						students: 1023,
						grade: 'senior',
						subjectId: 2
					}
				]
			}
		},
		computed: {
			// 筛选后的课程列表
			filteredCourses() {
				return this.courses.filter(course => {
					const gradeMatch = this.selectedGrade === 'all' || course.grade === this.selectedGrade;
					const subjectMatch = this.selectedSubject === 0 || course.subjectId === this.selectedSubject;
					return gradeMatch && subjectMatch;
				});
			}
		},
		methods: {
			// 跳转到课程详情
			goCourseDetail(id) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${id}`
				});
			}
		},
		onLoad(options) {
			// 接收参数
			if (options.subjectId) {
				this.selectedSubject = parseInt(options.subjectId);
			}
			if (options.type === 'recommend') {
				// 可以在这里添加推荐课程的逻辑
			}
		}
	}
</script>

<style scoped>
	.course-category {
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.filter-bar {
		background-color: #fff;
		padding: 16rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.filter-scroll {
		white-space: nowrap;
		padding: 0 20rpx;
	}

	.filter-item {
		display: inline-block;
		padding: 10rpx 20rpx;
		margin-right: 20rpx;
		font-size: 26rpx;
		color: #666;
		background-color: #f5f5f5;
		border-radius: 20rpx;
	}

	.filter-item.active {
		color: #fff;
		background-color: #007aff;
	}

	.content-wrapper {
		display: flex;
		height: calc(100vh - 120rpx);
	}

	.category-nav {
		width: 180rpx;
		background-color: #f5f5f5;
		border-right: 1rpx solid #eee;
	}

	.nav-item {
		padding: 24rpx 0;
		text-align: center;
		font-size: 28rpx;
		color: #666;
		border-bottom: 1rpx solid #eee;
	}

	.nav-item.active {
		color: #007aff;
		background-color: #fff;
		border-left: 4rpx solid #007aff;
	}

	.course-list {
		flex: 1;
		padding: 20rpx;
		overflow-y: auto;
		background-color: #fff;
	}

	.course-item {
		display: flex;
		margin-bottom: 20rpx;
		padding: 16rpx;
		background-color: #fafafa;
		border-radius: 8rpx;
	}

	.course-info {
		flex: 1;
		margin-left: 16rpx;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.course-title {
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
		margin-bottom: 8rpx;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.course-teacher {
		font-size: 24rpx;
		color: #999;
		margin-bottom: 8rpx;
	}

	.course-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.course-students {
		font-size: 22rpx;
		color: #999;
	}

	.course-price {
		font-size: 28rpx;
		font-weight: 500;
		color: #ff6b35;
	}

	.empty-state {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
	}
</style>