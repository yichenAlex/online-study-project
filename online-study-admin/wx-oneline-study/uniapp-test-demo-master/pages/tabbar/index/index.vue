<template>
	<view>
		<!-- 搜索栏 -->
		<view class="search-bar">
			<view class="search-input" @click="goSearch">
				<text class="iconfont icon-search"></text>
				<text class="placeholder">搜索课程、老师</text>
			</view>
		</view>

		<!-- 轮播图 -->
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" class="banner">
			<swiper-item v-for="(item, index) in banners" :key="index">
				<image :src="item.src" mode="aspectFill" style="width: 100%; height: 300rpx;"></image>
			</swiper-item>
		</swiper>

		<!-- 功能导航 -->
		<view class="nav-icons">
			<view class="nav-item" v-for="(item, index) in navIcons" :key="index" @click="navigate(item.path)">
				<image :src="item.icon" mode="aspectFit" style="width: 80rpx; height: 80rpx;"></image>
				<text class="nav-text">{{item.text}}</text>
			</view>
		</view>

		<!-- 推荐课程 -->
		<view class="course-section">
			<view class="section-header">
				<text class="section-title">推荐课程</text>
				<text class="more-text" @click="goCourseList">查看更多</text>
			</view>
			<view class="course-grid">
				<course-list v-for="(item, index) in recommendedCourses" :key="index" :item="item" type="two" @click="goCourseDetail(item.id)"></course-list>
			</view>
		</view>

		<!-- 热门课程 -->
		<view class="course-section">
			<view class="section-header">
				<text class="section-title">热门课程</text>
				<text class="more-text" @click="goCourseList">查看更多</text>
			</view>
			<scroll-view scroll-x="true" class="course-scroll">
				<course-list v-for="(item, index) in hotCourses" :key="index" :item="item" type="two" style="margin-right: 20rpx;" @click="goCourseDetail(item.id)"></course-list>
			</scroll-view>
		</view>

		<!-- 学科分类 -->
		<view class="subject-section">
			<view class="section-header">
				<text class="section-title">学科分类</text>
			</view>
			<view class="subject-list">
				<view class="subject-item" v-for="(item, index) in subjects" :key="index" @click="goSubjectCourses(item.id)">
					<image :src="item.icon" mode="aspectFit" style="width: 60rpx; height: 60rpx;"></image>
					<text class="subject-name">{{item.name}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 轮播图数据
				banners: [
					{ src: '/static/demo/banner/banner1.png', id: 1 },
					{ src: '/static/demo/banner/banner2.png', id: 2 },
					{ src: '/static/demo/banner/banner1.png', id: 3 }
				],
				// 导航图标数据
				navIcons: [
					// { icon: '/static/demo/icon/course.png', text: '全部课程', path: '/pages/course/category' },
					// { icon: '/static/demo/icon/pt.png', text: '精品课程', path: '/pages/course/category?type=recommend' },
					// { icon: '/static/demo/icon/column.png', text: '直播课堂', path: '/pages/course/category?type=live' },
					// { icon: '/static/demo/icon/test.png', text: '在线测试', path: '/pages/exam/index' },
					// { icon: '/static/demo/icon/book.png', text: '电子教材', path: '/pages/textbook/index' },
					// { icon: '/static/demo/icon/ms.png', text: '名师辅导', path: '/pages/teacher/index' },
					// { icon: '/static/demo/icon/ask.png', text: '在线答疑', path: '/pages/question/index' },
					// { icon: '/static/demo/icon/hd.png', text: '活动中心', path: '/pages/activity/index' }
				],
				// 推荐课程数据
				recommendedCourses: [
					{
						id: 1,
						title: '小学数学基础课程',
						cover: '/static/demo/cover/1.png',
						price: '99.00',
						t_price: '199.00',
						type: 'video',
						students: 1234
					},
					{
						id: 2,
						title: '初中英语语法精讲',
						cover: '/static/demo/cover/2.png',
						price: '129.00',
						t_price: '258.00',
						type: 'video',
						students: 892
					},
					{
						id: 3,
						title: '高中物理实验课',
						cover: '/static/demo/cover/3.png',
						price: '159.00',
						t_price: '318.00',
						type: 'video',
						students: 654
					},
					{
						id: 4,
						title: '小学语文阅读提升',
						cover: '/static/demo/cover/4.png',
						price: '89.00',
						t_price: '178.00',
						type: 'audio',
						students: 987
					}
				],
				// 热门课程数据
				hotCourses: [
					{
						id: 5,
						title: '小升初数学冲刺',
						cover: '/static/demo/cover/1.png',
						price: '199.00',
						t_price: '398.00',
						type: 'video',
						students: 2341
					},
					{
						id: 6,
						title: '中考化学总复习',
						cover: '/static/demo/cover/5.png',
						price: '259.00',
						t_price: '518.00',
						type: 'video',
						students: 1567
					},
					{
						id: 7,
						title: '高考语文作文指导',
						cover: '/static/demo/cover/6.png',
						price: '299.00',
						t_price: '598.00',
						type: 'video',
						students: 1892
					}
				],
				// 学科分类数据
				subjects: [
					{ id: 1, name: '语文', icon: '/static/c1.png' },
					{ id: 2, name: '数学', icon: '/static/c2.png' },
					{ id: 3, name: '英语', icon: '/static/c3.png' },
					{ id: 4, name: '物理', icon: '/static/c4.png' },
					{ id: 5, name: '化学', icon: '/static/c5.png' },
					{ id: 6, name: '生物', icon: '/static/c6.png' },
					{ id: 7, name: '历史', icon: '/static/c7.png' },
					{ id: 8, name: '地理', icon: '/static/c8.png' },
					{ id: 9, name: '政治', icon: '/static/c9.png' }
				]
			}
		},
		methods: {
			// 跳转到搜索页面
			goSearch() {
				uni.navigateTo({
					url: '/pages/search/index'
				})
			},
			// 导航到指定页面
			navigate(path) {
				uni.navigateTo({
					url: path
				})
			},
			// 跳转到课程列表
			goCourseList() {
				uni.navigateTo({
					url: '/pages/course/category'
				})
			},
			// 跳转到课程详情
			goCourseDetail(id) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${id}`
				})
			},
			// 跳转到学科课程列表
			goSubjectCourses(subjectId) {
				uni.navigateTo({
					url: `/pages/course/category?subjectId=${subjectId}`
				})
			}
		}
	}
</script>

<style scoped>
	.search-bar {
		padding: 20rpx;
		background-color: #fff;
	}
	.search-input {
		display: flex;
		align-items: center;
		background-color: #f5f5f5;
		border-radius: 40rpx;
		padding: 15rpx 30rpx;
	}
	.search-input .iconfont {
		color: #999;
		margin-right: 10rpx;
	}
	.search-input .placeholder {
		color: #999;
		font-size: 28rpx;
	}
	.banner {
		width: 100%;
		height: 300rpx;
	}
	.nav-icons {
		display: flex;
		flex-wrap: wrap;
		padding: 20rpx;
		background-color: #fff;
		border-bottom: 10rpx solid #f5f5f5;
	}
	.nav-item {
		width: 25%;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-bottom: 20rpx;
	}
	.nav-text {
		margin-top: 10rpx;
		font-size: 24rpx;
		color: #333;
	}
	.course-section {
		background-color: #fff;
		margin-bottom: 10rpx;
		padding: 20rpx;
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
	.course-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}
	.course-scroll {
		display: flex;
		padding-bottom: 10rpx;
	}
	.subject-section {
		background-color: #fff;
		padding: 20rpx;
	}
	.subject-list {
		display: flex;
		flex-wrap: wrap;
	}
	.subject-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 20%;
		margin-bottom: 30rpx;
	}
	.subject-name {
		margin-top: 10rpx;
		font-size: 26rpx;
		color: #333;
	}
</style>
