import axios from '@/until/request'

//获取系统配置
export function getSysConfig(){
    return axios.get('/admin/sysconfig')
}

// 修改系统设置
export function updateSysConfig(data){
   return axios.post('/admin/sysconfig',data)
}

// 文件上传
export const FileUpload='/api/admin/sysconfig/upload'
 
