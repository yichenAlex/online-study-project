<template>
	<view class="scroll-row-item course" :class="'course-'+ type">
		<view class="position-relative">
			<image :src="item.cover" mode="widthFix"></image>
			<view class="course-type-tag">{{formatType}}</view>
			<view class="course-students-tag" v-if="item.students">
				<text class="iconfont icon-user"></text>
				{{item.students}}人学习
			</view>
		</view>
		<view class="flex flex-column flex-shrink">
			<text class="text-ellipsis font-md course-title">{{item.title}}</text>
			<view class="font-sm text-light-muted my-1 course-teacher" v-if="item.teacher">
				<text class="iconfont icon-teacher"></text>
				{{item.teacher}}
			</view>
			<view class="flex flex-1 align-end">
				<text class="font-md text-accent" v-if="item.price !== '0.00'">¥{{item.price}}</text>
				<text class="font-md text-main" v-else>免费</text>
				<text class="font-sm text-light-muted" v-if="item.t_price">{{item.t_price}}</text>
			</view>
		</view>
	</view>
</template>

<script>
	let opt = {
		media: '图文',
		audio: '音频',
		video: '视频',
		column: '专栏'
	}
	export default {
		name:"course-list",
		props: {
			item: Object,
			type: {
				type: String,
				default: 'two'
			}
		},
		
		data() {
			return {
				
			};
		},
		computed: {
		  formatType() {
			let type = this.item.type
		    return opt[type]
		  }
		}
		
	}
</script>

<style>
.course{
	background-color: #fff;
	border-radius: 12rpx;
	overflow: hidden;
	box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	transition: all 0.3s ease;
}

.course:active {
	transform: translateY(2rpx);
	box-shadow: 0 1rpx 6rpx rgba(0, 0, 0, 0.05);
}

.course-two{
	width: 340rpx;
	margin-left: 20rpx;
	margin-bottom: 20rpx;
}

.course-two image, .course-two>view:first-child{
	width: 340rpx;
	height: 180rpx;
}

.course-two>view:last-child>text:first-child {
	margin-top: 10rpx;
}

.course>view:first-child>view {
	position: absolute;
	padding: 4rpx 16rpx;
	border-radius: 16rpx;
	font-size: 24rpx;
}

.course-type-tag {
	background-color: rgba(76, 175, 80, 0.9);
	color: #fff;
	left: 12rpx;
	top: 12rpx;
}

.course-students-tag {
	background-color: rgba(0, 0, 0, 0.6);
	color: #fff;
	right: 12rpx;
	bottom: 12rpx;
	font-size: 22rpx;
}

.course-students-tag .iconfont {
	margin-right: 4rpx;
}

.course-one {
	display: flex !important;
	padding: 20rpx;
}

.course-one>view:first-child {
	margin-right: 20rpx;
}

.course-one image, .course-one>view:first-child {
	width: 300rpx;
	height: 170rpx;
	flex-shrink: 1;
}

.course-title {
	color: #333;
	font-weight: 500;
	line-height: 44rpx;
}

.course-teacher {
	color: #666;
}

.course-teacher .iconfont {
	margin-right: 6rpx;
}
</style>