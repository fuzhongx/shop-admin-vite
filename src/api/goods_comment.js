import axios from '@/until/request'


//商品评论列表
export function getGoodsCommentList(page, query={}) {
    let p = []
    for (const key in query) {
        if (query[key]) {
            p.push(`${key}=${encodeURIComponent(query[key])}`)//防止参数丢失limit=10,keyword='ceshi'
        }

    }
    let r = p.join('&')   //limit=10&keyword=ceshi
    r = r ? `?`+r : '' //?limit=10&keyword=ceshi
    return axios.get(`/admin/goods_comment/${page}${r}`)
}

// 修改管理员状态
export function updateGoodsCommentStatus(id,status){
    return axios.post(`/admin/goods_comment/${id}/update_status`,{status})
}


//回复商品评价
export function reviewGoodsComment(id,data){
    return axios.post(`/admin/goods_comment/review/${id}`,{data})
}