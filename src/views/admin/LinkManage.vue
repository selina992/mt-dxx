<template>
	<div>
		<div>
			<el-form ref="searchForm" :model="searchForm" inline>
				<el-form-item label="网站名称">
					<el-input v-model="searchForm.name" clearable></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="el-icon-search">搜索</el-button>
					<el-button type="info" icon="el-icon-refresh-left">重置</el-button>
				</el-form-item>
			</el-form>
		</div>
		<el-button type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
		<el-button type="danger" icon="el-icon-remove-outline">批量删除</el-button>
		
		<el-table
				ref="multipleTable"
				:data="tableData"
				tooltip-effect="dark"
				style="width: 100%"
				@selection-change="handleSelectionChange">
			<el-table-column
					type="selection"
					width="55">
			</el-table-column>
			<!--            <el-table-column-->
			<!--                label="link"-->
			<!--                width="120">-->
			<!--                <template slot-scope="scope">-->
			<!--                    <a :href="scope.row.link" target="_blank">{{scope.row.link}}</a>-->
			<!--                </template>-->
			<!--            </el-table-column>-->
			<el-table-column
					prop="name"
					label="网站名称"
					width="120">
			</el-table-column>
			<el-table-column
					prop="link"
					label="网站链接"
					show-overflow-tooltip>
			</el-table-column>
			<el-table-column label="操作">
				<template slot-scope="scope">
					<el-button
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
					<el-form-item label="网站名称">
						<el-input v-model="formData.name" autocomplete="off"></el-input>
					</el-form-item>
					<el-form-item label="网站链接">
						<el-input v-model="formData.link" autocomplete="off"></el-input>
					</el-form-item>
				</el-form>
				<div class="demo-drawer__footer" style="display: flex;justify-content: space-around">
					<el-button icon="el-icon-close" @click="isDrawerDialog=false">取消</el-button>
					<el-button type="primary" icon="el-icon-check" @click="submit">提交</el-button>
				</div>
			</div>
		</el-drawer>
		
		<el-pagination
				background
				layout="prev, pager, next"
				:total="1000">
		</el-pagination>
	
	</div>
</template>
<script>
export default {
	data(){
		return {
			searchForm:{},
			tableData: [{
				id: '2016-05-03',
				name: '王小虎',
				link: 'http://www.xxx.com'
			}, ],
			multipleSelection: [],
			formData:{},
			isDrawerDialog:false
		}
		
	},
	methods: {
		handleSelectionChange(val) {
			this.multipleSelection = val;
		},
		/**
		 * 编辑
		 * @param row
		 */
		handleEdit(row) {
			this.isDrawerDialog = true
		},
		handleDelete(row) {
		
		},
		//提交
		submit(){
			this.isDrawerDialog = false
		},
		/**
		 * 新增
		 */
		handleAdd(){
			this.isDrawerDialog = true
		},
		
	}
}

</script>
