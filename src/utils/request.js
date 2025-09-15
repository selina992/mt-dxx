import axios from "axios"
import router from "../router"
import Element from "element-ui"

//设置请求地址
axios.defaults.baseURL = "https://diaoxinxin.com/"

const request = axios.create({
    timeout: 5000,
    headers:{}
})

request.interceptors.request.use(config=>{
    if(localStorage.getItem("systemUser") !== null){
        //token
        config.headers["token"] = JSON.parse(localStorage.getItem("systemUser")).token
    }
    return config;
})

request.interceptors.response.use(
    response => {
        let res = response.data
        // 200 表示成功
        if(res.code === 200){
            return response.data
        }else{
            if(res.code === 301 || res.code === 401){
                Element.Message.error(res.msg)

                //跳转到登录页面
                router.push({path:"/login"})
                return Promise.reject(res.msg)
            }

            Element.Message.error(!res.msg?"系统异常，请联系管理员":res.msg)
            return Promise.reject(res.msg)

        }
    },
    error => {
        console.log(error)
        return Promise.reject(error)
    }


)

export default  request

