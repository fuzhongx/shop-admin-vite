import axios from '@/until/request';
import {queryParams} from '@/composables/util.js'


//分销数据统计
export function getAgentTotal() {
    return axios.get(`/admin/agent/statistics`)
}

//推广订单列表
export function getUserAgentList(page=1,query={}) {
    let r=queryParams(query)
    return axios.get(`/admin/user_bill/${page}${r}`)
}

//分销推广员列表
export function getAgentList(page=1,query={}) {
    let r=queryParams(query)
    return axios.get(`/admin/agent/${page}${r}`)
}


//分销设置
export function getAgenSettingtList() {
    return axios.get(`/admin/distribution_setting/get`)
}

export const UploadAgentAction='http://ceshi13.dishait.cn/admin/distribution_setting/set'

