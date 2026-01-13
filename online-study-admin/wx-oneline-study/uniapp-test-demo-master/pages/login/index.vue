<template>
	<view class="login-page">
		<!-- 登录头部 -->
		<view class="login-header">
			<image :src="'/static/logo.png'" class="login-logo" mode="aspectFit"></image>
			<view class="login-title">中小学在线教育</view>
			<view class="login-subtitle">让学习更高效</view>
		</view>

		<!-- 登录表单 -->
		<view class="login-form">
			<!-- 用户名/手机号输入 -->
			<view class="form-item">
				<text class="iconfont icon-user"></text>
				<input
					v-model="loginForm.username"
					placeholder="请输入手机号或用户名"
					class="form-input"
					type="text"
				>
			</view>

			<!-- 密码输入 -->
			<view class="form-item">
				<text class="iconfont icon-lock"></text>
				<input
					v-model="loginForm.password"
					placeholder="请输入密码"
					class="form-input"
					type="password"
				>
				<text class="password-toggle" @click="togglePasswordVisible">
					<text class="iconfont" :class="passwordVisible ? 'icon-eye' : 'icon-eye-open'"></text>
				</text>
			</view>

<!--			&lt;!&ndash; 忘记密码 &ndash;&gt;-->
<!--			<view class="forgot-password" @click="goForgotPassword">-->
<!--				忘记密码？-->
<!--			</view>-->

			<!-- 登录按钮 -->
			<button
				class="login-button"
				@click="login"
				:loading="loading"
				:disabled="loading"
			>
				登录
			</button>

			<!-- 其他登录方式 -->
<!--			<view class="other-login">-->
<!--				<view class="other-login-title">-->
<!--					<view class="line"></view>-->
<!--					<text>其他登录方式</text>-->
<!--					<view class="line"></view>-->
<!--				</view>-->
<!--				<view class="other-login-buttons">-->
<!--					<button class="wechat-login" @click="wechatLogin">-->
<!--						<text class="iconfont icon-weixin"></text>-->
<!--						微信登录-->
<!--					</button>-->
<!--				</view>-->
<!--			</view>-->

			<!-- 注册入口 -->
<!--			<view class="register-link">-->
<!--				还没有账号？-->
<!--				<text class="register-btn" @click="goRegister">立即注册</text>-->
<!--			</view>-->
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 登录表单数据
				loginForm: {
					username: '',
					password: ''
				},
				// 密码是否可见
				passwordVisible: false,
				// 登录加载状态
				loading: false
			}
		},
		methods: {
			// 切换密码可见性
			togglePasswordVisible() {
				this.passwordVisible = !this.passwordVisible;
			},
			// 表单验证
			validateForm() {
				if (!this.loginForm.username.trim()) {
					uni.showToast({
						title: '请输入手机号或用户名',
						icon: 'none'
					});
					return false;
				}

				if (!this.loginForm.password.trim()) {
					uni.showToast({
						title: '请输入密码',
						icon: 'none'
					});
					return false;
				}

				if (this.loginForm.password.length < 6) {
					uni.showToast({
						title: '密码长度不能少于6位',
						icon: 'none'
					});
					return false;
				}

				return true;
			},
			// 登录
			login() {
				if (!this.validateForm()) {
					return;
				}

				this.loading = true;

				// 模拟登录请求
			setTimeout(() => {
					// 模拟登录成功
					uni.setStorageSync('userInfo', {
						id: 1,
						username: this.loginForm.username,
						nickname: '学生用户',
						avatar: '/static/default-avatar.png',
						phone: this.loginForm.username,
						gender: 0,
						grade: '七年级',
						school: '示范中学'
					});

					uni.setStorageSync('token', 'fake-token-' + Date.now());

					uni.showToast({
						title: '登录成功',
						icon: 'success'
					});

					// 登录成功后跳转到首页
					setTimeout(() => {
						uni.switchTab({
							url: '/pages/tabbar/index/index'
						});
					}, 1500);

					this.loading = false;
				}, 1500);
			},
			// 微信登录
			wechatLogin() {
				// 模拟微信登录
				uni.showToast({
					title: '微信登录功能开发中',
					icon: 'none'
				});

				// 实际开发中应使用:
				// uni.login({
				//   provider: 'weixin',
				//   success: (res) => {
				//     // 发送 res.code 到后台换取 openId, sessionKey, unionId
				//   }
				// });
			},
			// 跳转到忘记密码页面
			goForgotPassword() {
				uni.showToast({
					title: '忘记密码功能开发中',
					icon: 'none'
				});
			},
			// 跳转到注册页面
			goRegister() {
				uni.showToast({
					title: '注册功能开发中',
					icon: 'none'
				});
			}
		}
	}
</script>

<style scoped>
	.login-page {
		min-height: 100vh;
		background-color: #f8f9fa;
		padding: 60rpx 40rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.login-header {
		text-align: center;
		margin-bottom: 60rpx;
	}

	.login-logo {
		width: 160rpx;
		height: 160rpx;
		margin-bottom: 20rpx;
	}

	.login-title {
		font-size: 48rpx;
		font-weight: bold;
		color: #4CAF50;
		margin-bottom: 10rpx;
	}

	.login-subtitle {
		font-size: 28rpx;
		color: #999;
	}

	.login-form {
		width: 100%;
		max-width: 600rpx;
	}

	.form-item {
		background-color: #fff;
		border-radius: 12rpx;
		padding: 0 24rpx;
		margin-bottom: 30rpx;
		display: flex;
		align-items: center;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
	}

	.form-item .iconfont {
		font-size: 32rpx;
		color: #4CAF50;
		margin-right: 20rpx;
	}

	.form-input {
		flex: 1;
		height: 100rpx;
		font-size: 28rpx;
		color: #333;
	}

	.form-input::placeholder {
		color: #999;
	}

	.password-toggle {
		font-size: 32rpx;
		color: #999;
	}

	.forgot-password {
		text-align: right;
		font-size: 26rpx;
		color: #2196F3;
		margin-bottom: 40rpx;
	}

	.login-button {
		width: 100%;
		height: 100rpx;
		background-color: #4CAF50;
		color: #fff;
		font-size: 32rpx;
		font-weight: 500;
		border-radius: 12rpx;
		margin-bottom: 40rpx;
		box-shadow: 0 4rpx 16rpx rgba(76, 175, 80, 0.3);
	}

	.login-button::after {
		border: none;
	}

	.login-button[disabled] {
		background-color: #A5D6A7;
		box-shadow: none;
	}

	.other-login {
		margin-bottom: 40rpx;
	}

	.other-login-title {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
	}

	.line {
		flex: 1;
		height: 1rpx;
		background-color: #eee;
	}

	.other-login-title text {
		padding: 0 20rpx;
		font-size: 24rpx;
		color: #999;
	}

	.other-login-buttons {
		display: flex;
		justify-content: center;
	}

	.wechat-login {
		background-color: #fff;
		border: 1rpx solid #E0F7FA;
		color: #4CAF50;
		font-size: 28rpx;
		padding: 20rpx 60rpx;
		border-radius: 12rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.wechat-login::after {
		border: none;
	}

	.wechat-login .iconfont {
		font-size: 36rpx;
		margin-right: 10rpx;
	}

	.register-link {
		text-align: center;
		font-size: 26rpx;
		color: #666;
	}

	.register-btn {
		color: #4CAF50;
		font-weight: 500;
		margin-left: 10rpx;
	}
</style>
