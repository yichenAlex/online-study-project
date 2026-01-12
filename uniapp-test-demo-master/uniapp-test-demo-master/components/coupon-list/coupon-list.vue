<template>
	<view class="p-2">
		<scroll-view scroll-x="true" class="scroll-row">
			<view class="mr-3" style="width: 310rpx; display: inline-flex; color: white;" v-for="i in 3" :key="i">
				<view class="flex flex-column align-center justify-center bg-hover-warning px-2 py-2" style="border-right: 4rpx dashed;">
					<text class="">￥100</text>
					<text class="font-sm">满￥200可用</text>
				</view>
				<view class="flex align-center justify-center bg-warning font" hover-class="bg-hover-warning" style="width: 120rpx;">
					<text>领取</text>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		name:"coupon-list",
		data() {
			return {
				
			};
		}
	}
</script>

<style>

</style>