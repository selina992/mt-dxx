<template>
	<el-container style="height: 100%">
		<el-aside style="width: 200px;background: #000;overflow-x: hidden">
			
			<!--            <h3 style="text-align: center;color: #fff;height: 30px;line-height: 30px;margin-top: 11px">在线管理系统</h3>-->
			
			<div style="display: flex;justify-content: center">
				<img :src="img" alt="" style="width: 30px;height: 30px;    position: relative;top: 10px;">
				<div
						style="margin-left:10px;font-size:19px;color: #fff;height: 30px;line-height: 30px;margin-top: 11px">
					在线管理系统
				</div>
			</div>
			<el-menu
					background-color="#000"
					text-color="#FFF"
					:default-openeds="[]"
					router
					default-active="home"
					style="border:none"
			>
				<el-menu-item index="home"><i class="el-icon-s-home"></i><span slot="title">首页</span></el-menu-item>
				<el-menu-item index="linkManage"><i class="el-icon-house"></i><span slot="title">友链管理</span></el-menu-item>
				<el-menu-item index="sysUserManage"><i class="el-icon-warning-outline"></i><span slot="title">用户管理</span></el-menu-item>
				<el-menu-item><i class="el-icon-s-home"></i><span slot="title">首页</span></el-menu-item>
				
				<el-submenu index="">
					<template slot="title">
						<i class="el-icon-s-home"> <span style="font-size:14px;margin-left: 10px;color: #fff" slot="title">二级导航</span></i>
					</template>
					<el-menu-item><i class="el-icon-s-home"></i><span slot="title">二级导航</span></el-menu-item>
					<el-menu-item><i class="el-icon-s-home"></i><span slot="title">二级导航</span></el-menu-item>
				
				</el-submenu>
			
			</el-menu>
		</el-aside>
		<el-container>
			<el-header style="text-align: right;font-size: 12px;background: skyblue;height: 60px">
				<el-avatar :size="30" shape="circle"
									 style="width: 30px;height: 30px;position: relative;top: 15px;right: 10px"
									 :src="img"></el-avatar>
				
				<el-dropdown>
					<span class="el-dropdown-link" style="cursor: pointer;position: relative;top: 6px;color: #409EFF;">管理员<i class="el-icon-arrow-down el-icon--right"></i>
					</span>
					<el-dropdown-menu slot="dropdown">
						<el-dropdown-item><span  @click="editUserInfo">个人信息</span></el-dropdown-item>
						<el-dropdown-item><span  @click="editPassword">修改密码</span></el-dropdown-item>
						<el-dropdown-item><span  @click="logout">退出登录</span></el-dropdown-item>
					</el-dropdown-menu>
				</el-dropdown>
			
			</el-header>
			<el-main style="padding: 10px">
				<router-view/>
			
			</el-main>
		
		</el-container>
	
	
	</el-container>

</template>

<script>
import utils from "@/utils/utils";

export default {
	name: "AdminLayout",
	data() {
		return {
			//在vue中导入图片
			img: require("@/assets/logo.png"),
			userInfo: utils.getUserInfo()
		}
	},
	methods: {
		/**
		 * 编辑用户信息
		 */
		editUserInfo() {
			//跳转到修改个人信息页面
			this.$router.push({
				path:"/editUserInfo"
			})
		},
		/**
		 * 修改密码
		 */
		editPassword() {
			//跳转掉修改密码页面
			this.$router.push({
				path:"/editPassword"
			})
		},
		/**
		 * 退出登录
		 */
		logout() {
			this.$message({
				message: "退出登录成功，正在跳转",
				type: "success"
			})
			localStorage.removeItem("systemUser")
			//延迟3秒跳转到登录页
			setTimeout(()=>{
				this.$router.push({
					path:"/login"
				})
			},3000)
		},
	}
}

</script>

