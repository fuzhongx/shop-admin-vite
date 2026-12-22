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

