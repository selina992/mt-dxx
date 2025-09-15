<template>
	<div class="container">
		<div class="box">
			<div class="login">用户登录</div>
			
			<el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px">
				<el-form-item label="" prop="username">
					<el-input v-model="ruleForm.username" autocomplete="off" placeholder="请输入用户名称" clearable></el-input>
				</el-form-item>
				<el-form-item label="" prop="password">
					<el-input v-model="ruleForm.password" autocomplete="off" placeholder="请输入用户密码" clearable
										show-password></el-input>
				</el-form-item>
				
				<el-form-item label="">
					<div style="margin-bottom: 15px">
						<el-button type="primary" @click="submitForm('ruleForm')">立即登录</el-button>
					</div>
					<div>
						<el-button @click="resetForm('ruleForm')">重置</el-button>
					</div>
					
					<router-link tag="span" :to="{path: 'register'}">
						<el-button style="margin-top: 10px;">跳转到注册</el-button>
					</router-link>
					
					<router-link tag="span" :to="{path: 'forgetPassword'}">
						<el-button style="margin-top: 10px;">忘记密码</el-button>
					</router-link>
				
				</el-form-item>
			
			</el-form>
		</div>
	</div>
</template>
<script>
export default {
	data() {
		return {
			ruleForm: {
				username: "",
				password: "",
			},
			rules: {
				username: [
					{required: true, message: "请输入用户名称", trigger: "blur"},
					{min: 2, max: 15, message: "长度在[2]到[15]字符", trigger: "blur"}
				],
				password: [
					{required: true, message: "请输入用户密码", trigger: "blur"},
					{min: 2, max: 15, message: "长度在[2]到[15]字符", trigger: "blur"}
				],
			}
		}
	},
	methods: {
		submitForm(formName) {
			this.$refs[formName].validate((valid) => {
				if (valid) {
					
					/*this.request.post("/sysUser/login",this.ruleForm).then(res => {
						this.$message({
							message:"登录成功，正在跳转",
							type:"success"
						})
						//将数据存储在本地
						localStorage.setItem("systemUser",JSON.stringify(res.data))
						
						//user用户跳转前台 admin跳转后台
						if(res.data.roleType === "USER"){
							this.$router.push({path:"/front/index"})
						}else{
							this.$router.push({path:"/"})
						}
					})*/
					
					//将数据存储在本地
					localStorage.setItem("systemUser",JSON.stringify('2222'))
					this.$router.push({path: "/"})
					
				} else {
					this.$message({
						message: "验证失败，请重试~",
						type: "error"
					})
					return false;
				}
			});
			
		},
		resetForm(formName) {
			this.$refs[formName].resetFields()
		}
	}
	
	
}
</script>
<style>
.box .el-form-item__content {
	/*权重 最高的*/
	margin-left: 0 !important;
}

.box .el-button {
	width: 100% !important;
}

</style>

<!--表示在当前页面生效-->
<style scoped>
.container {
	width: 100%;
	height: 100%;
	/*相对定位*/
	position: relative;
	background: url("../assets/background.jpg") 100% 100%;
	background-size: cover;
}

.login {
	text-align: center;
	margin-bottom: 15px;
	font-size: 22px;
	color: #000;
}

.box {
	overflow: hidden;
	width: 350px;
	/*上右下左*/
	padding: 22px 22px 0 22px;
	box-sizing: border-box;
	/*绝对定位*/
	position: absolute;
	top: 50%;
	left: 50%;
	/*自适应宽高度*/
	transform: translateX(-50%) translateY(-50%);
	background-color: #FFF;
	border-radius: 5px;
}
</style>

