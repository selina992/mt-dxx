<template>
	<div class="container">
		<div class="box">
			<div class="login">找回密码</div>
			<el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
				
				<el-form-item prop="mobile">
					<el-input type="mobile"
										v-model="ruleForm.mobile"
										auto-complete="off"
										placeholder="手机号"
					></el-input>
				</el-form-item>
				<el-form-item prop="code" >
					<el-input type="code"
										v-model="ruleForm.code"
										auto-complete="off"
										placeholder="验证码（随便填）"
					></el-input>
				</el-form-item>
				
				<el-form-item>
					<div style="margin-bottom: 15px">
						<el-button type="primary" @click="submitForm('ruleForm')" >一键找回</el-button>
					</div>
					<div>
						<el-button @click="resetForm('ruleForm')" >重置</el-button>
					</div>
					<router-link tag="span" :to="{path:'login'}">
						<el-button style="margin-top: 10px" >跳转到登录</el-button>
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
				mobile: "",
				code: ""
			},
			rules: {
				mobile: [
					{required: true, message: '请输入手机号', trigger: 'blur'},
				],
				code: [
					{required: true, message: '请输入验证码', trigger: 'blur'},
				],
			}
		};
	},
	methods: {
		submitForm(formName) {
			this.$refs[formName].validate((valid) => {
				if (valid) {
					console.log(this.ruleForm)
					this.request.get("/sysUser/forgetPassword", {
						params:this.ruleForm
					}).then(res => {
						console.log(res)
						if (res.code === 200) {
							this.$message({
								message: res.msg,
								type: "success"
							})
							
						}
					})
				} else {
					console.log('error submit!!');
					return false;
				}
			});
		},
		resetForm(formName) {
			this.$refs[formName].resetFields();
		}
	}
}
</script>
<style>
.box .el-form-item__content{
	margin-left: 0!important;
}

.box .el-button {
	width: 100%!important;
}

</style>
<style scoped>
.container {
	width: 100%;
	height: 100%;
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
	width:350px;
	padding: 22px 22px 0 22px;
	box-sizing: border-box;
	position: absolute;
	left: 50%;
	top: 50%;
	transform: translateY(-50%) translateX(-50%);
	background-color: #FFF;
	border-radius: 5px;
}
.wx {
	width: 150px;
	height: 150px;
	display: block;
	margin: 0 auto;
}
</style>


