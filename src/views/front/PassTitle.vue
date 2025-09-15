<template>
	<div style="padding: 0 10px;">
		<van-tabs v-model="activeName" color="#007dff">
			<van-tab title="单个上传" name="a">
				<!-- Field 是基于 Cell 实现的，可以使用 CellGroup 作为容器来提供外边框。 -->
				<van-cell-group>
					<van-field v-model="value"
										 placeholder="请输入链接"
										 @input="onInput"
					/>
				</van-cell-group>
				<p class="p-field">userId：{{ userId }} </p>
				<p class="p-field">taskId：{{ taskId }} </p>
				<div style="margin: 16px;">
					<van-button round block type="info" @click="submit">提交</van-button>
				</div>
			</van-tab>
			
			<van-tab title="批量上传" name="b">
				<van-cell-group>
					<van-field
							v-model="message"
							rows="12"
							:autosize=" { maxHeight: 160, minHeight: 50 }"
							type="textarea"
							placeholder="每行一个链接"
					/>
				</van-cell-group>
				<div style="margin: 16px;">
					<van-button round block type="info" @click="submit">提交</van-button>
				</div>
			</van-tab>
		</van-tabs>
	</div>
</template>
<script>
import {Dialog} from "vant";

export default {
	data(){
		return {
			activeName: 'a',
			value: '',
			userId: '',
			taskId: '',
			message: ''
		}
	},
	mounted() {},
	methods: {
		onInput(val){
			console.log(val)
			const urlParams = new URLSearchParams(val);
			const userValue = urlParams.get('userId');
			const taskValue = urlParams.get('encryptMockTaskNo');
			this.userId = userValue;
			this.taskId = taskValue;
			console.log('userId', userValue);
		},
		submit() {
			Dialog.alert({
				title: '提示',
				message: '请先输入有效的链接'
			}).then(() => {})
		}
	}
}
</script>
<style scoped>
.van-field {
	border: 1px solid #ccc;
	margin: 20px 10px;
	width: calc(100% - 20px);
}
.p-field {
	font-size: 1rem;
	line-height: 2;
	display: -webkit-box; /* 将对象作为弹性伸缩盒子模型显示 */
	-webkit-line-clamp: 2; /* 显示的行数 */
	-webkit-box-orient: vertical; /* 设置或检索伸缩盒对象的子元素的排列方式 */
	overflow: hidden; /* 溢出隐藏 */
}
</style>

