<template>
	<div style="height: 100%">
		<div style="margin-top: 30px;margin-bottom: 100px">
			<router-view />
		</div>
		<van-tabbar v-model="active" @change="onChange" route>
			<van-tabbar-item icon="search" to="/front/index">搜题</van-tabbar-item>
			<van-tabbar-item icon="upgrade" to="/front/passTitle">传题</van-tabbar-item>
			<van-tabbar-item icon="friends-o" to="/front/judgeDailyPaper">判官日报</van-tabbar-item>
			<van-tabbar-item icon="contact-o" to="/front/my">我的</van-tabbar-item>
		</van-tabbar>
	</div>
</template>

<script>
export default {
	name: "AdminLayout",
	data() {
		return {
			active: 0,
		}
	},
	methods: {
		onChange(e) {
			console.log(e)
			this.active = e;
		}
	}
}

</script>

<style scoped>
input, input:focus,
textarea, textarea:focus,
select, select:focus {
	font-size: 16px !important;
}
</style>

