import axios from '@/until/request'

//获取系统配置
export function getSysConfig(){
    return axios.get('/admin/sysconfig')
}

export function updateSysConfig(data){
   return axios.post('/admin/sysconfig',data)
}
