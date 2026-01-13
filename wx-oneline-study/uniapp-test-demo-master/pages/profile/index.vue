<template>
	<view class="profile-page">
		<!-- 页面头部 -->
		<view class="page-header">
			<view class="header-left" @click="goBack">
				<text class="iconfont icon-left"></text>
			</view>
			<view class="header-title">个人资料</view>
			<view class="header-right" @click="saveProfile" v-if="isEditing">
				<text class="save-btn">保存</text>
			</view>
			<view class="header-right" @click="startEdit" v-else>
				<text class="edit-btn">编辑</text>
			</view>
		</view>

		<!-- 个人资料内容 -->
		<view class="profile-content">
			<!-- 头像 -->
			<view class="profile-item avatar-item">
				<view class="item-label">头像</view>
				<view class="avatar-container" @click="uploadAvatar">
					<image :src="profile.avatar" mode="aspectFill" class="avatar-image"></image>
					<view class="avatar-edit-mask" v-if="isEditing">
						<text class="iconfont icon-camera"></text>
						<text class="upload-text">更换头像</text>
					</view>
				</view>
			</view>

			<!-- 昵称 -->
			<view class="profile-item">
				<view class="item-label">昵称</view>
				<view class="item-content">
					<input 
						v-if="isEditing" 
						v-model="profile.nickname" 
						placeholder="请输入昵称" 
						class="content-input"
					>
					<text v-else class="content-text">{{ profile.nickname || '未设置' }}</text>
				</view>
			</view>

			<!-- 手机号 -->
			<view class="profile-item">
				<view class="item-label">手机号</view>
				<view class="item-content">
					<text class="content-text">{{ profile.phone || '未设置' }}</text>
					<text class="verify-btn" v-if="!isEditing && profile.phone">验证</text>
				</view>
			</view>

			<!-- 性别 -->
			<view class="profile-item">
				<view class="item-label">性别</view>
				<view class="item-content">
					<view class="gender-select" v-if="isEditing">
						<text 
							class="gender-option" 
							:class="{ active: profile.gender === 0 }"
							@click="profile.gender = 0"
						>保密</text>
						<text 
							class="gender-option" 
							:class="{ active: profile.gender === 1 }"
							@click="profile.gender = 1"
						>男</text>
						<text 
							class="gender-option" 
							:class="{ active: profile.gender === 2 }"
							@click="profile.gender = 2"
						>女</text>
					</view>
					<text v-else class="content-text">{{ genderText }}</text>
				</view>
			</view>

			<!-- 年级 -->
			<view class="profile-item">
				<view class="item-label">年级</view>
				<view class="item-content">
					<input 
						v-if="isEditing" 
						v-model="profile.grade" 
						placeholder="请输入年级" 
						class="content-input"
					>
					<text v-else class="content-text">{{ profile.grade || '未设置' }}</text>
				</view>
			</view>

			<!-- 学校 -->
			<view class="profile-item">
				<view class="item-label">学校</view>
				<view class="item-content">
					<input 
						v-if="isEditing" 
						v-model="profile.school" 
						placeholder="请输入学校" 
						class="content-input"
					>
					<text v-else class="content-text">{{ profile.school || '未设置' }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 是否处于编辑模式
				isEditing: false,
				// 用户资料
				profile: {
					id: '',
					nickname: '',
					avatar: '',
					phone: '',
					gender: 0,
					grade: '',
					school: ''
				},
				// 原始资料备份
				originalProfile: {}
			}
		},
		computed: {
			// 性别文本
			genderText() {
				if (this.profile.gender === 1) {
					return '男';
				} else if (this.profile.gender === 2) {
					return '女';
				} else {
					return '保密';
				}
			}
		},
		methods: {
			// 返回上一页
			goBack() {
				uni.navigateBack();
			},
			// 开始编辑
			startEdit() {
				this.isEditing = true;
				// 备份原始资料
				this.originalProfile = JSON.parse(JSON.stringify(this.profile));
			},
			// 保存资料
			saveProfile() {
				// 表单验证
				if (!this.profile.nickname.trim()) {
					uni.showToast({
						title: '请输入昵称',
						icon: 'none'
					});
					return;
				}

				// 模拟保存过程
				uni.showLoading({
					title: '保存中...'
				});

				setTimeout(() => {
					// 更新本地存储的用户信息
					const userInfo = uni.getStorageSync('userInfo');
					if (userInfo) {
						uni.setStorageSync('userInfo', {
							...userInfo,
							...this.profile
						});
					}

					uni.hideLoading();
					uni.showToast({
						title: '保存成功',
						icon: 'success'
					});

					// 退出编辑模式
					this.isEditing = false;
				}, 1000);
			},
			// 上传头像
			uploadAvatar() {
				if (!this.isEditing) return;

				uni.showActionSheet({
					itemList: ['从相册选择', '拍照'],
					success: (res) => {
						let sourceType = [];
						if (res.tapIndex === 0) {
							sourceType = ['album'];
						} else {
							sourceType = ['camera'];
						}

						// 调用文件选择API
						uni.chooseImage({
							sourceType: sourceType,
							count: 1,
							crop: {
								width: 200,
								height: 200,
								quality: 0.8
							},
							success: (chooseRes) => {
								// 模拟上传头像
								uni.showLoading({
									title: '上传中...'
								});

								setTimeout(() => {
									// 这里应该调用上传接口，返回新的头像URL
									this.profile.avatar = chooseRes.tempFilePaths[0];
									uni.hideLoading();
									uni.showToast({
										title: '头像更新成功',
										icon: 'success'
									});
								}, 1000);
							}
						});
					}
				});
			},
			// 加载用户资料
			loadProfile() {
				const userInfo = uni.getStorageSync('userInfo');
				if (userInfo) {
					this.profile = {
						...userInfo,
						id: userInfo.id || '',
						nickname: userInfo.nickname || '',
						avatar: userInfo.avatar || '/static/default-avatar.png',
						phone: userInfo.phone || '',
						gender: userInfo.gender !== undefined ? userInfo.gender : 0,
						grade: userInfo.grade || '',
						school: userInfo.school || ''
					};
				}
			}
		},
		onLoad() {
			// 加载用户资料
			this.loadProfile();
		}
	}
</script>

<style scoped>
	.profile-page {
		background-color: #f8f9fa;
		min-height: 100vh;
	}

	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 100rpx;
		padding: 0 30rpx;
		background-color: #fff;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.header-left, .header-right {
		width: 80rpx;
		height: 100rpx;
		display: flex;
		align-items: center;
	}

	.header-left {
		justify-content: flex-start;
	}

	.header-right {
		justify-content: flex-end;
	}

	.header-left .iconfont {
		font-size: 36rpx;
		color: #333;
	}

	.header-title {
		font-size: 32rpx;
		font-weight: 500;
		color: #333;
	}

	.edit-btn, .save-btn {
		font-size: 28rpx;
		font-weight: 500;
	}

	.edit-btn {
		color: #4CAF50;
	}

	.save-btn {
		color: #2196F3;
	}

	.profile-content {
		margin-top: 20rpx;
		background-color: #fff;
	}

	.profile-item {
		display: flex;
		align-items: center;
		padding: 0 30rpx;
		height: 120rpx;
		border-bottom: 1rpx solid #eee;
	}

	.profile-item:last-child {
		border-bottom: none;
	}

	.item-label {
		width: 160rpx;
		font-size: 28rpx;
		color: #333;
	}

	.item-content {
		flex: 1;
		text-align: right;
	}

	.content-text {
		font-size: 28rpx;
		color: #666;
	}

	.content-input {
		width: 100%;
		height: 60rpx;
		font-size: 28rpx;
		color: #333;
		text-align: right;
		border: none;
	}

	.content-input::placeholder {
		color: #999;
	}

	.verify-btn {
		font-size: 26rpx;
		color: #2196F3;
		margin-left: 20rpx;
	}

	/* 头像部分 */
	.avatar-item {
		padding: 30rpx;
		height: auto;
		min-height: 120rpx;
		align-items: flex-start;
	}

	.avatar-container {
		position: relative;
		width: 140rpx;
		height: 140rpx;
		border-radius: 50%;
		overflow: hidden;
	}

	.avatar-image {
		width: 100%;
		height: 100%;
	}

	.avatar-edit-mask {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.5);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		color: #fff;
	}

	.avatar-edit-mask .iconfont {
		font-size: 40rpx;
		margin-bottom: 10rpx;
	}

	.upload-text {
		font-size: 24rpx;
	}

	/* 性别选择 */
	.gender-select {
		display: flex;
		justify-content: flex-end;
	}

	.gender-option {
		padding: 12rpx 30rpx;
		margin-left: 20rpx;
		border-radius: 30rpx;
		font-size: 26rpx;
		border: 1rpx solid #ddd;
		color: #666;
	}

	.gender-option.active {
		background-color: #E8F5E9;
		color: #4CAF50;
		border-color: #4CAF50;
	}
</style>