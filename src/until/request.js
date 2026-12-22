import axios from 'axios'
import { getToken } from '@/composables/auto'
import { toast } from '@/composables/util'

const service = axios.create({
    baseURL: "/api"
})

// 添加请求拦截器
service.interceptors.request.use(function (config) {

    // 在发送请求之前做些什么
    const token = getToken()

    if (token) {
        config.headers['token'] = token  //添加请求头
    }

    return config;
}, function (error) {

    // 对请求错误做些什么
    return Promise.reject(error);
});

// 添加响应拦截器
service.interceptors.response.use(function (response) {
    // 对响应数据做点什么
    return response.request.responseType=='blob'? response.data : response.data.data;
}, function (error) {
    if(error.response.data.errorCode&&error.response.data.errorCode==40000){
        error.response.data.msg='当前功能只是演示，数据只有程序员能变更，暂不允许他人变更 !!'
        toast(error.response.data.msg || '网络异常，请求失败', 'error', 3000)
    }else{
        // 对响应错误做点什么
        toast(error.response.data.msg || '网络异常，请求失败', 'error', 3000)
    }

    return Promise.reject(error);
});



export default service