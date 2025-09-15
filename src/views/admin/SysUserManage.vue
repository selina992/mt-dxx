<template>
	<div>
		<div>
			<el-form ref="searchForm" :model="searchForm" inline>
				<el-form-item label="用户名称" prop="username">
					<el-input v-model="searchForm.username" placeholder="请输入用户名称" clearable></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="el-icon-search" @click="handleSearch">搜索</el-button>
					<el-button type="info" icon="el-icon-refresh-left" @click="resetForm">重置</el-button>
				</el-form-item>
			</el-form>
		</div>
		<el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
		<el-button type="danger" icon="el-icon-remove-outline" :disabled="ids.length<=0" @click="batchDelete">批量删除</el-button>
		
		<el-table
				ref="multipleTable"
				:data="listData"
				style="width: 100%"
				@selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55"></el-table-column>
			<el-table-column prop="id" label="ID" ></el-table-column>
			<el-table-column prop="username" label="用户名称" ></el-table-column>
			<el-table-column prop="img" label="头像" ></el-table-column>
			<el-table-column prop="createTime" label="创建时间" width="150" ></el-table-column>
			<el-table-column prop="mobile" label="手机号" width="120"></el-table-column>
			<el-table-column prop="email" label="邮箱"  width="120"></el-table-column>
			
			<el-table-column prop="age" label="年龄" ></el-table-column>
			<el-table-column prop="gender" label="性别" ></el-table-column>
			<el-table-column prop="roleType" label="角色" ></el-table-column>
			<el-table-column prop="status" label="状态" ></el-table-column>
			
			<el-table-column label="操作" fixed="right" width="200">
				<template slot-scope="scope">
					<el-button
							type="primary"
							@click="handleEdit(scope.row)" icon="el-icon-edit-outline">编辑</el-button>
					<el-button
							type="danger"
							@click="handleDelete(scope.row)" icon="el-icon-remove-outline">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		
		
		<!--        :before-close="handleClose"-->
		<el-drawer
				:title="formData.id?'编辑':'新增'"
				:visible.sync="isDrawerDialog"
				direction="rtl"
				size="400px"
				:wrapper-closable="false"
		>
			<div class="demo-drawer__content" style="padding-right: 40px;box-sizing: border-box">
				<el-form :model="formData" label-width="100px">
					<!--确保用户名称的唯一性-->
					<el-form-item label="用户名称">
						<el-input v-model="formData.username" autocomplete="off" :disabled="formData.id"></el-input>
					</el-form-item>
					<el-form-item label="用户密码">
						<el-input v-model="formData.password" show-password autocomplete="off" ></el-input>
					</el-form-item>
					<!--头像组件-->
					<el-form-item label="头像">
						<el-input v-model="formData.img" autocomplete="off"></el-input>
					</el-form-item>
					<el-form-item label="手机号">
						<el-input v-model="formData.mobile" autocomplete="off"></el-input>
					</el-form-item>
					<el-form-item label="邮箱">
						<el-input v-model="formData.email" autocomplete="off"></el-input>
					</el-form-item>
					
					<el-form-item label="年龄">
						<el-input v-model="formData.age" type="number" autocomplete="off"></el-input>
					</el-form-item>
					<el-form-item label="性别">
						<el-radio-group v-model="formData.gender">
							<el-radio label="男"></el-radio>
							<el-radio label="女"></el-radio>
						</el-radio-group>
					</el-form-item>
					<el-form-item label="角色">
						<el-select v-model="formData.roleType" placeholder="请选择">
							<el-option v-for="item in roleList"
												 :key="item.id"
												 :label="item.name"
												 :value="item.role"
							>
							</el-option>
						</el-select>
					</el-form-item>
					<el-form-item label="状态">
						<el-select v-model="formData.status" placeholder="请选择">
							<el-option v-for="item in statusList"
												 :key="item.id"
												 :label="item.value"
												 :value="item.value"
							>
							</el-option>
						</el-select>
					</el-form-item>
				
				</el-form>
				<div class="demo-drawer__footer" style="display: flex;justify-content: space-around">
					<el-button icon="el-icon-close" @click="isDrawerDialog=false">取消</el-button>
					<el-button type="primary" icon="el-icon-check" @click="submit">提交</el-button>
				</div>
			</div>
		</el-drawer>
		
		<el-pagination
				:current-page="pageInfo.pageNum"
				:page-size="pageInfo.pageSize"
				:total="total"
				@size-change="sizeChange"
				@current-change="currentChange"
				background
				:page-sizes="[5,10, 20, 30, 40, 50, 100]"
				
				layout="sizes, prev, pager, next"
		>
		</el-pagination>
	
	</div>
</template>
<script>
export default {
	data(){
		return {
			searchForm:{},
			listData: [],
			//新增或编辑
			formData:{},
			isDrawerDialog:false,
			total:0,
			//分页对象
			pageInfo:{
				//当前页
				pageNum:1,
				//每页的条数
				pageSize:10
			},
			//存放需要删除的ID
			ids:[],
			roleList:[
				{
					name:"管理员",
					role:"ADMIN"
				},
				{
					name:"普通用户",
					role:"USER"
				}
			],
			statusList:[
				{
					value:"启用"
				},
				{
					value:"禁用",
				}
			],
		}
		
	},
	created() {
		//调用方法
		this.getPageList()
	},
	methods: {
		//获取分页数据
		getPageList() {
			//pageInfo 分页条件，searchForm 查询条件
			this.request.get("/sysUser/findPage",{params: Object.assign(this.searchForm,this.pageInfo)}
			).then(res=>{
				//获取列表数据
				this.listData = res.data.list
				//获取数据总数
				this.total = res.data.total
			})
			
		},
		//提交
		submit(){
			
			//使用三元表达式优化代码
			//通过id判断请求路径
			const url = this.formData.id?"/sysUser/updateById":"/sysUser/add"
			//通过id判断请求方法
			const method = this.formData.id?"put":"post"
			
			this.request[method](url,this.formData).then(res=>{
				this.isDrawerDialog = false
				this.$message({
					message: res.msg,
					type:"success"
				})
				//添加成功 调用分页
				this.getPageList()
			})
		},
		/**
		 * 新增
		 */
		handleAdd(){
			//每次点击新增，要清空提交表单中已经填写的数据
			this.formData = {}
			this.isDrawerDialog = true
		},
		/**
		 * 编辑
		 * @param row
		 */
		handleEdit(row) {
			//当前对象需要赋值给forData 能不能直接赋值
			this.formData = Object.assign({},row)
			console.log(row)
			this.isDrawerDialog = true
		},
		handleSearch(){
			//每次点击搜索，都要从第一页开始查询
			this.pageInfo.pageNum=1
			
			this.getPageList()
		},
		/**
		 * 重置查询表单
		 */
		resetForm(){
			//重置表单数据之后，重新拉取列表数据
			this.$refs['searchForm'].resetFields()
			console.log(this.searchForm)
			this.getPageList()
		},
		/**
		 * 当修改每页显示条数时触发
		 */
		sizeChange(num){
			this.pageInfo.pageSize = num
			this.getPageList()
		},
		/**
		 * 点击分页后触发
		 */
		currentChange(num){
			this.pageInfo.pageNum=num
			this.getPageList()
		},
		//当多选框状态发生变化时触发 当选择项发生变化时会触发该事件
		handleSelectionChange(val) {
			//需求：取出每条数据的ID
			this.ids = val.map(item => item.id)
		},
		/**
		 * 单选删除
		 * @param row
		 */
		handleDelete(row) {
			//获取单个ID
			this.ids = [row.id]
			this.batchDelete()
		},
		batchDelete(){
			//需求： 需要在字符串中显示变量 es6 模板字符串
			
			this.$confirm(`此操作将永久删除ID为[${this.ids}]的数据, 是否继续?`, '提示', {
				confirmButtonText: '确定',
				cancelButtonText: '取消',
				type: 'warning'
			}).then(() => {
				//向后端去发起请求
				this.request.delete("/sysUser/delBatch",{data: this.ids}).then(res=>{
					this.$message({
						type:"success",
						message:res.msg
					})
					//清空ids
					this.ids=[]
					
					//重新发起请求
					this.getPageList()
				})
				
			}).catch(() => {
				this.$message({
					type: 'info',
					message: '已取消删除'
				});
				//清空ids
				this.ids=[]
				//取消表格多选
				this.$refs.multipleTable.clearSelection()
			});
		},
		
		
	}
}

</script>

