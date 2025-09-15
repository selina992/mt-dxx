<template>
	<div>
		<div ref="searchHeight" style='position: fixed; top: 0; width: 100%; z-index: 1;'>
			<van-search
					v-model="value"
					shape="round"
					background="#4fc08d"
					show-action
					placeholder="请输入题目关键词"
					@search="onSearch"
					@cancel="onCancel"
					ref="searchHeight"
			>
				<template #action>
					<div @click="onSearchClick(value)" style="font-size: 20px;">搜索</div>
				</template>
			</van-search>
		</div>
		
		<div :style="{ marginTop: `${height}px` }">
			<van-list
					v-model="loading"
					:finished="finished"
					finished-text="没有更多了"
					@load="onLoad"
			>
				<van-cell v-for="(item, index) in list" :key="index" title="">
					<template #label>
						<van-row gutter="30">
							<van-col span="6">
								<van-image
										width="100"
										height="100"
										radius="6"
										lazy-load
										:src="item.reviewPicList[0]"
								/>
							</van-col>
							<van-col span="18">
								<div class="title">{{ item.reviewContent }}</div>
								<van-row type="flex" justify="space-between" style="margin-top: 10px">
									<van-col span="8">
										<div class="labelTitle">评价时间</div>
										<p style="color: #606060; font-weight: 500; font-size: 0.85rem">{{ item.time | formatDate }}</p>
									</van-col>
									<van-col span="6">
										<div class="labelTitle">比例</div>
										<p style="font-weight: 500; font-size: 0.85rem">
											<span style="color: red">{{ item.newOpposeRatio }}</span> : <span style="color: blue">{{ item.newSupportRatio }}</span>
										</p>
									</van-col>
									<van-col span="4">
										<div class="labelTitle">结果</div>
										<p style="font-weight: 500; font-size: 0.85rem" :style="{ color: item.newOpposeRatio > 51 ? 'red' : 'blue' }">{{ item.newOpposeRatio > 51 ? '合适' : '不合适' }}</p>
									</van-col>
								</van-row>
							</van-col>
						</van-row>
					</template>
				</van-cell>
			</van-list>
		</div>
	</div>
</template>

<script>
import { Toast } from 'vant';

export default {
	name: "Index",
	data(){
		return {
			value: '',
			height: '',
			list: [
				{ reviewContent: '炒饭太难吃了，都成坨了，第一次吃这么难吃的炒饭', time: 1751968112000, newOpposeRatio
							: '92', newSupportRatio: '8', reviewPicList: ["https://p0.meituan.net/wmcomment/f5543ff39ac168bb44f7b5a0daea5f09601141.jpg"]},
				{ reviewContent: '😀筷子给我吃了', time: 1724561976000, newOpposeRatio
							: '75', newSupportRatio: '25', reviewPicList: ['https://p0.meituan.net/wmcomment/22f280109d2caed1f9e3a1255a414a43947616.jpg'] },
				{ reviewContent: '没给番茄酱', time: 1706941889000, newOpposeRatio
							: '66', newSupportRatio: '34', reviewPicList: []},
				{ reviewContent: '这是虎皮的鸭爪吗？？？', time: 1714212404000, newOpposeRatio
							: '84', newSupportRatio: '16',  reviewPicList: ["https://p0.meituan.net/wmcomment/7aa865fb5722c781f0cb6cd61bf080e2134320.jpg"]},
				{ reviewContent: '没心情吃', time: 1722831945000, newOpposeRatio
							: '4', newSupportRatio: '96',  reviewPicList: []},
				{ reviewContent: '汉堡多给一个', time: 1724214233000, newOpposeRatio
							: '7', newSupportRatio: '93',  reviewPicList: []},
				{ reviewContent: '次品', time: 1739438352000, newOpposeRatio
							: '62', newSupportRatio: '38',  reviewPicList: ['https://p0.meituan.net/wmcomment/55c4e4ac90d1599efa28b87d79113cda277127.jpg']},
				{ reviewContent: '这就是传说中的5斤，是那个环节才问题了，黑心', time: 1722913358000, newOpposeRatio
							: '93', newSupportRatio: '7',  reviewPicList: ['https://p0.meituan.net/wmcomment/75caac56de682b8b4a0a9691ebf401af349912.jpg']},
				{ reviewContent: '选中辣，都没放辣', time: 1744106848000, newOpposeRatio
							: '65', newSupportRatio: '35',  reviewPicList: ['https://p0.meituan.net/wmcomment/df27fb8b8e0e1830e1ccc5ff5fe10dee1474244.jpg']},
				{ reviewContent: '你自己看看你家的图片，第一次看见黄色的白菜，', time: 1747962483000, newOpposeRatio
							: '28', newSupportRatio: '72',  reviewPicList: ['https://p0.meituan.net/wmcomment/5e86e3ae1fe81e7b11b1e6354ec06d75445379.jpg']},
				{ reviewContent: '#【每天都开心】11朵香槟玫瑰花束送女朋友送闺蜜生日鲜花鲜花礼物 花店免费送货上门# 她不喜欢\\n', time: 1746283543000, newOpposeRatio
							: '12', newSupportRatio: '88',  reviewPicList: []},
					
			],
			loading: false,
			finished: false,
		}
	},
	filters: {
		formatDate(timestamp){
			const date = new Date(timestamp);
			const year = date.getFullYear();
			const month = ('0' + (date.getMonth() + 1)).slice(-2);
			const day = ('0' + date.getDate()).slice(-2);
			return year + '-' + month + '-' + day;
		}
	},
	mounted() {
		const element = this.$refs.searchHeight;
		const rect = element.getBoundingClientRect();
		this.height = rect.height;
		console.log(`Width: ${rect.width}, Height: ${rect.height}`)
	},
	created() {
		this.getPageList()
	},
	methods:{
		onLoad() {
		
		},
		onSearch(val) {
			Toast(val);
		},
		onSearchClick(val){
			Toast(val);
		},
		onCancel() {
			Toast('取消');
		},
		getPageList(){
			/*this.request.get("/api/recent").then(res=>{
				console.log(res)
				this.linkList = res.data
			})*/
		}
	}
}
</script>

<style scoped>
.title {
	color: #101010;
	font-size: 1rem;
	font-weight: 500;
	line-height: 1.3;
	display: -webkit-box; /* 将对象作为弹性伸缩盒子模型显示 */
	-webkit-line-clamp: 2; /* 显示的行数 */
	-webkit-box-orient: vertical; /* 设置或检索伸缩盒对象的子元素的排列方式 */
	overflow: hidden; /* 溢出隐藏 */
}
.labelTitle {
	font-size: .75rem;
}
</style>
