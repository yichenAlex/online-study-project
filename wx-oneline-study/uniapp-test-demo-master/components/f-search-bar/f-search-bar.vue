<template>
	<view class="p-2">
		<view style="background-color: #F5F5F1; color: #928E8A;" class="flex align-center justify-center py-2 rounded">
			<uni-icons color="#928E8A" type="search" size="30"></uni-icons>
			<text class="ml-2">{{ placeholder }}</text>
		</view>
	</view>
</template>

<script>
	export default {
		name:"f-search-bar",
		props: {
			placeholder: String
		},
		data() {
			return {
				
			};
		}
	}
</script>

<style>

</style>