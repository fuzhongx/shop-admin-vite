import axios from '@/until/request';
import {queryParams} from '@/composables/util.js'


//获取列表数据
export function getOrderList(page = 1,query={}) {
    let r=queryParams(query)
    return axios.get(`/admin/order/${page}${r}`)
}

// 删除
export function deleteOrder(ids) {
    return axios.post(`/admin/order/delete_all`,{ids})
}

//导出订单数据
export function ExportOrderDate(query={}) {
    let r=queryParams(query)
    return axios.post(`/admin/order/excelexport${r}`,{},{
        responseType:'blob'
    })
}

//查看物流
export function getShipInfo(id) {
    return axios.get(`/admin/order/${id}/get_ship_info`)
}

//同意or拒绝付款
export function agreeOrRefund(id,data) {
    return axios.post(`/admin/order/${id}/handle_refund`,data)
}


//订单发货
export function shipMent(id,data) {
    return axios.post(`/admin/order/${id}/ship`,data)
}

//快递公司列表
export function getShipList() {
    return axios.get(`/admin/express_company/1`)
}