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

// 删除
export function deleteCoupon(id) {
    return axios.post(`/admin/coupon/${id}/delete`)
}


//新增
export function createCoupon(data) {
    return axios.post('/admin/coupon', data)
}

//修改
export function updateCoupon(id, data) {
    return axios.post(`/admin/coupon/${id}`, data)
}

// 修改状态
export function updateCouponStatus(id, status) {
    return axios.post(`/admin/coupon/${id}/update_status`, { status })
}

