import Vue from 'vue'
import App from './App.vue'
import router from './router'

Vue.config.productionTip = false

import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
import * as Vant from './utils/vant';
// import "lib-flexible";

Vue.use(ElementUI, {size: 'small'});
Vue.component(Vant);

//导入request
import request from "@/utils/request";

Vue.prototype.request = request
//设置一下请求地址
// Vue.prototype.httpUrl = "https://diaoxinxin.com/"

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
