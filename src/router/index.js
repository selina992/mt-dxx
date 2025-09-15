import Vue from 'vue'
import VueRouter from 'vue-router'
import FrontLayout from "@/views/layout/FrontLayout.vue"
import AdminLayout from "@/views/layout/AdminLayout.vue";

Vue.use(VueRouter)

const routes = [
    //前端路由的创建
  {
    path: '/front',
    name: '',
    component: FrontLayout,
    redirect: '/front/index',
    children: [
      { path: 'index', name: 'Index', component:() => import('../views/front/Index') },
      { path: 'passTitle', name: 'PassTitle', component:() => import('../views/front/PassTitle') },
      { path: 'judgeDailyPaper', name: 'JudgeDailyPaper', component:() => import('../views/front/JudgeDailyPaper') },
      { path: 'my', name: 'My', component:() => import('../views/front/My') },
      { path: "editUserInfo", name: "editUserInfo", component: ()=> import("../views/EditUserInfo") },
      { path: "editPassword", name: "editPassword", component: ()=> import("../views/EditPassword") },
    ]
  },
  {
    path: '/',
    name: '',
    component: AdminLayout,
    // 强制跳转的页面路径
    redirect: '/home',
    children: [
      { path: 'home', name: 'home', component:() => import('../views/admin/Home') },
      { path: "linkManage", name:"linkManage", component: ()=> import("../views/admin/LinkManage") },
      { path: "sysUserManage", name: "sysUserManage", component: ()=> import("../views/admin/SysUserManage") },
      { path: "editUserInfo", name: "editUserInfo", component: ()=> import("../views/EditUserInfo") },
      { path: "editPassword", name: "editPassword", component: ()=> import("../views/EditPassword") },
    ]
  },
  { path: "/login", name:"login", component: ()=> import("../views/Login") },
  { path: "/register", name:"register", component: ()=> import("../views/Register") },
  { path: "/forgetPassword", name:"forgetPassword", component: ()=> import("../views/ForgetPassword") },
  //404路由规则
  {
    path:"*",//匹配所有未定义的路径
    name:"NotFound",
    component:() => import("../views/404.vue")
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
