import axios from '@/until/request';
import {queryParams} from '@/composables/util.js'


//获取列表数据
export function getGoodsList(page = 1,query={}) {
    let r=queryParams(query)
    return axios.get(`/admin/goods/${page}${r}`)
}




// 批量删除
export function deleteGoods(ids) {
    ids=Array.isArray(ids)? ids : [ids]
     return axios.post(`/admin/goods/delete_all`,{ids})
 }

// 批量恢复
export function unDeleteGoods(ids) {
    ids=Array.isArray(ids)? ids : [ids]
     return axios.post(`/admin/goods/restore`,{ids})
 }

//新增
export function createGoods(data) {
    return axios.post('/admin/goods', data)
}

//修改
export function updateGoods(id, data) {
    return axios.post(`/admin/goods/${id}`, data)
}

// 修改状态
export function updateGoodsStatus(ids, status) {
    return axios.post(`/admin/goods/changestatus`, { ids,status })
}

//设置轮播图
export function setGoodsImage(id,banners) {
    return axios.post(`/admin/goods/banners/${id}`,{banners})
}

//查看商品
export function readGoods(id) {
    return axios.get(`/admin/goods/read/${id}`)
}

//批量上架、下架
export function GoodsChangeStatus(ids,status) {
    return axios.post(`/admin/goods/changestatus`,{ids,status})
}


