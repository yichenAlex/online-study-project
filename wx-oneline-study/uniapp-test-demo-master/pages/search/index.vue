<template>
	<view class="search-page">
		<!-- 搜索栏 -->
		<view class="search-bar">
			<view class="search-input-container">
				<text class="iconfont icon-search"></text>
				<input 
					v-model="searchKeyword" 
					placeholder="搜索课程、老师" 
					class="search-input" 
					@confirm="doSearch"
					focus
				>
				<text class="iconfont icon-delete" v-if="searchKeyword" @click="clearSearch"></text>
			</view>
			<text class="search-btn" @click="doSearch">搜索</text>
		</view>

		<!-- 搜索历史和热门搜索 -->
		<view class="search-suggestions" v-if="!searchResults.length">
			<!-- 搜索历史 -->
			<view class="history-section" v-if="searchHistory.length">
				<view class="section-header">
					<text class="section-title">搜索历史</text>
					<text class="clear-btn" @click="clearHistory">清除历史</text>
				</view>
				<view class="history-tags">
					<text class="history-tag" v-for="(item, index) in searchHistory" :key="index" @click="searchWithKeyword(item)">{{ item }}</text>
				</view>
			</view>

			<!-- 热门搜索 -->
			<view class="hot-section">
				<view class="section-header">
					<text class="section-title">热门搜索</text>
				</view>
				<view class="hot-tags">
					<text class="hot-tag" v-for="(item, index) in hotSearch" :key="index" @click="searchWithKeyword(item)">{{ item }}</text>
				</view>
			</view>
		</view>

		<!-- 搜索结果 -->
		<view class="search-results" v-if="searchResults.length">
			<!-- 筛选条件 -->
			<view class="filter-section">
				<scroll-view scroll-x="true" class="filter-scroll">
					<view class="filter-item" :class="{ active: selectedFilter === 'all' }" @click="selectedFilter = 'all'">全部</view>
					<view class="filter-item" :class="{ active: selectedFilter === 'free' }" @click="selectedFilter = 'free'">免费</view>
					<view class="filter-item" :class="{ active: selectedFilter === 'paid' }" @click="selectedFilter = 'paid'">付费</view>
					<view class="filter-item" :class="{ active: selectedFilter === 'video' }" @click="selectedFilter = 'video'">视频</view>
					<view class="filter-item" :class="{ active: selectedFilter === 'audio' }" @click="selectedFilter = 'audio'">音频</view>
				</scroll-view>
			</view>

			<!-- 结果列表 -->
			<view class="results-list">
				<view class="result-item" v-for="course in filteredResults" :key="course.id" @click="goCourseDetail(course.id)">
					<image :src="course.cover" mode="aspectFill" style="width: 150rpx; height: 100rpx; border-radius: 8rpx;"></image>
					<view class="course-info">
						<text class="course-title">{{ course.title }}</text>
						<text class="course-teacher">{{ course.teacher }}</text>
						<view class="course-meta">
							<text class="course-students">{{ course.students }}人学习</text>
							<text class="course-price">{{ course.price === '0.00' ? '免费' : '¥' + course.price }}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 搜索结果统计 -->
			<view class="results-stats">
				<text class="stats-text">找到 {{ filteredResults.length }} 个相关课程</text>
			</view>
		</view>

		<!-- 搜索为空状态 -->
		<view class="empty-state" v-if="searchKeyword && !searchResults.length">
			<text class="empty-text">未找到相关课程</text>
			<text class="empty-subtext">试试其他关键词吧</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 搜索关键词
				searchKeyword: '',
				// 搜索历史
				searchHistory: [],
				// 热门搜索
				hotSearch: ['小学数学', '初中英语', '高中物理', '语文阅读', '数学思维', '英语语法', '物理实验', '化学方程式'],
				// 搜索结果
				searchResults: [],
				// 筛选条件
				selectedFilter: 'all',
				// 模拟课程数据
				allCourses: [
					{
						id: 1,
						title: '小学数学基础课程',
						cover: '/static/demo/cover/1.png',
						teacher: '张老师',
						price: '99.00',
						students: 1234,
						type: 'video'
					},
					{
						id: 2,
						title: '初中英语语法精讲',
						cover: '/static/demo/cover/2.png',
						teacher: '李老师',
						price: '129.00',
						students: 892,
						type: 'video'
					},
					{
						id: 3,
						title: '高中物理实验课',
						cover: '/static/demo/cover/3.png',
						teacher: '王老师',
						price: '159.00',
						students: 654,
						type: 'video'
					},
					{
						id: 4,
						title: '小学语文阅读提升',
						cover: '/static/demo/cover/4.png',
						teacher: '刘老师',
						price: '89.00',
						students: 987,
						type: 'audio'
					},
					{
						id: 5,
						title: '小学数学思维训练',
						cover: '/static/demo/cover/1.png',
						teacher: '陈老师',
						price: '119.00',
						students: 1567,
						type: 'video'
					},
					{
						id: 6,
						title: '免费英语入门课程',
						cover: '/static/demo/cover/2.png',
						teacher: '赵老师',
						price: '0.00',
						students: 2345,
						type: 'audio'
					},
					{
						id: 7,
						title: '高中数学函数专题',
						cover: '/static/demo/cover/3.png',
						teacher: '钱老师',
						price: '149.00',
						students: 1023,
						type: 'video'
					}
				]
			}
		},
		computed: {
			// 筛选后的搜索结果
			filteredResults() {
				if (this.selectedFilter === 'all') {
					return this.searchResults;
				} else if (this.selectedFilter === 'free') {
					return this.searchResults.filter(course => course.price === '0.00');
				} else if (this.selectedFilter === 'paid') {
					return this.searchResults.filter(course => course.price !== '0.00');
				} else {
					return this.searchResults.filter(course => course.type === this.selectedFilter);
				}
			}
		},
		methods: {
			// 执行搜索
			doSearch() {
				if (!this.searchKeyword.trim()) {
					return;
				}

				// 模拟搜索过程
				uni.showLoading({
					title: '搜索中...'
				});

				// 模拟网络请求延迟
			setTimeout(() => {
					// 根据关键词过滤课程
					this.searchResults = this.allCourses.filter(course => {
						return course.title.includes(this.searchKeyword) || course.teacher.includes(this.searchKeyword);
					});

					// 保存搜索历史
					this.saveSearchHistory();

					uni.hideLoading();
				}, 500);
			},
			// 用指定关键词搜索
			searchWithKeyword(keyword) {
				this.searchKeyword = keyword;
				this.doSearch();
			},
			// 清除搜索
			clearSearch() {
				this.searchKeyword = '';
				this.searchResults = [];
			},
			// 保存搜索历史
			saveSearchHistory() {
				// 去重
				let history = [...this.searchHistory];
				const index = history.indexOf(this.searchKeyword);
				if (index !== -1) {
					history.splice(index, 1);
				}
				history.unshift(this.searchKeyword);
				// 限制历史记录数量
				if (history.length > 10) {
					history = history.slice(0, 10);
				}
				this.searchHistory = history;
				// 保存到本地存储
				uni.setStorageSync('searchHistory', history);
			},
			// 清除搜索历史
			clearHistory() {
				uni.showModal({
					title: '清除历史',
					content: '您确定要清除所有搜索历史吗？',
					confirmText: '确定清除',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							this.searchHistory = [];
							uni.removeStorageSync('searchHistory');
						}
					}
				});
			},
			// 跳转到课程详情
			goCourseDetail(id) {
				uni.navigateTo({
					url: `/pages/course/detail?id=${id}`
				});
			}
		},
		onLoad() {
			// 加载搜索历史
			const history = uni.getStorageSync('searchHistory');
			if (history) {
				this.searchHistory = history;
			}
		}
	}
</script>

<style scoped>
	.search-page {
		background-color: #f5f5f5;
		min-height: 100vh;
		padding: 20rpx;
	}

	.search-bar {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
		background-color: #fff;
		padding: 10rpx;
		border-radius: 8rpx;
	}

	.search-input-container {
		flex: 1;
		display: flex;
		align-items: center;
		background-color: #f5f5f5;
		border-radius: 30rpx;
		padding: 10rpx 20rpx;
		margin-right: 20rpx;
	}

	.search-input-container .iconfont {
		color: #999;
		font-size: 30rpx;
		margin-right: 10rpx;
	}

	.search-input {
		flex: 1;
		font-size: 28rpx;
		padding: 10rpx 0;
	}

	.search-btn {
		font-size: 28rpx;
		color: #ff6b35;
		font-weight: 500;
	}

	.search-suggestions {
		background-color: #fff;
		border-radius: 8rpx;
		padding: 20rpx;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}

	.section-title {
		font-size: 28rpx;
		font-weight: 500;
		color: #333;
	}

	.clear-btn {
		font-size: 24rpx;
		color: #999;
	}

	.history-tags, .hot-tags {
		display: flex;
		flex-wrap: wrap;
	}

	.history-tag, .hot-tag {
		padding: 12rpx 24rpx;
		margin-right: 20rpx;
		margin-bottom: 20rpx;
		background-color: #f5f5f5;
		border-radius: 30rpx;
		font-size: 26rpx;
		color: #666;
	}

	.hot-tag {
		background-color: #fff3e0;
		color: #ff6b35;
	}

	.search-results {
		margin-top: 20rpx;
	}

	.filter-section {
		background-color: #fff;
		padding: 20rpx;
		border-radius: 8rpx;
		margin-bottom: 20rpx;
	}

	.filter-scroll {
		white-space: nowrap;
	}

	.filter-item {
		display: inline-block;
		padding: 10rpx 24rpx;
		margin-right: 20rpx;
		font-size: 26rpx;
		color: #666;
		background-color: #f5f5f5;
		border-radius: 30rpx;
	}

	.filter-item.active {
		color: #fff;
		background-color: #ff6b35;
	}

	.results-list {
		background-color: #fff;
		border-radius: 8rpx;
		padding: 20rpx;
	}

	.result-item {
		display: flex;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #eee;
	}

	.result-item:last-child {
		border-bottom: none;
	}

	.result-item .course-info {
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
		margin: 10rpx 0;
	}

	.course-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.course-students {
		font-size: 24rpx;
		color: #999;
	}

	.course-price {
		font-size: 28rpx;
		font-weight: bold;
		color: #ff6b35;
	}

	.results-stats {
		text-align: center;
		padding: 20rpx;
		font-size: 24rpx;
		color: #999;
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
	}
</style>