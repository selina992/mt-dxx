<template>
  <div>
		admin后台
		{{linkList}}
	</div>
</template>

<script>
export default {
	name: "Home",
	data(){
		return {
			linkList:[]
		}
	},
	created() {
		this.getPageList()
	},
	methods:{
		getPageList(){
			this.request.get("/link/list").then(res=>{
				console.log(res)
				this.linkList = res.data
			})
		}
	}
}
</script>

<style scoped>

</style>
