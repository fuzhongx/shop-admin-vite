<template>
    <el-card shadow="never">
        <template #header>
            <el-form :model="selectForm" ref="selectFormRef" :inline="true" @submit.prevent="getData" >
                <el-row :gutter="20">
                    <el-col :lg="8" :md="8" :offset="0" class="flex items-center"  >
                        <el-form-item label="商品标题" class="text-black">
                            <el-input v-model="selectForm.title" placeholder="商品标题" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :lg="8" :md="8" :offset="0">
                        <el-form-item>
                            <el-button type="primary" @click="getData">搜索</el-button>
                            <el-button @click="resetForm">重置</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </template>

        <el-table :data="tableData" stripe style="width: 100%"  v-loading="loading"
        :preserve-expanded-content="preserveExpanded"
        >

            <el-table-column type="expand">
                    <template #default="{row}">
                     <div class="flex ml-15" >
                      <el-avatar  :size="50" shape="circle" :src="row.user.avatar" fit="fill" class="mx-3"></el-avatar>
                      
                      <div class="w-[100%] px-3">
                        <div class="flex justify-between">
                            <div>
                                <p>{{ row.user.username }} <small>{{ row.review_time }}</small></p>
                                <p>{{ row.review.data }}</p>
                            </div>
                           
                            <el-button v-if="!row.review"  @click="handelReview(row.id)" size="small" class="mr-2">回复</el-button>
                            
                        </div>
                     
                        <div class="mt-2">
                            <el-image v-for="(item,index) in row.review.image" :key="index" :src="item" fit="fill" :lazy="true"
                             style="width: 100px; height: 100px;" class="rounded"></el-image>
                        </div>

                        <div v-if="row.review" class="bg-gray-100 w-[100%] p-3 mt-4 rounded" v-for="(item,index) in row.extra" :key="index">
                            <div class="flex justify-between mb-2">
                                <h6 class="font-bold">客服</h6>
                                <el-button type="primary" size="small"  @click="handleUpdateReview(row.id,item)" 
                                class=" bg-gray-400 border-gray-200" style="border-radius: 12px;">修改</el-button>
                            </div>
                            <div  @click="handelReview(row.id)">{{item.data}}</div>
                        </div>
                        <div v-if="showReview">
                            <el-input  v-model="reviewContent" :placeholder="'回复' + ''+row.user.username" type="textarea"></el-input>
                            <el-button class="mt-1" type="primary" size="default" @click.keyup.enter="handleSubmitReview(row.id)" :loading="loading ">保存</el-button>
                            <el-button class="mt-1" type="info" size="default" @click="()=>showReview=false">取消</el-button>
                        </div>
                      </div>

                     </div>
                    </template>
                </el-table-column>


            <el-table-column label="ID" align="center" prop="id" width="80" />
            <el-table-column prop="content" label="商品" width="250">
                <template #default="{ row }">
                    <div class="flex ">
                        <div>
                           <el-image :src="row.goods_item.cover" fit="fill" :lazy="true" class="w-[60px] h-[60px]"></el-image>
                        </div>
                        <div class="ml-3">
                            <h6>{{ row.goods_item.title}}</h6>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="评价信息" width="250">
                <template #default="{ row }">
                   <div>
                    <div>user:{{ row.user.username }}</div>
                    <div>
                        <el-rate
                            v-model="row.rating"
                            disabled
                            show-score
                            text-color="#ff9900"
                            :texts="['1', '2', '3', '4', '5']"
                        />
                    </div>
                   </div>
                </template>
            </el-table-column>
            <el-table-column label="评价时间" align="center" prop="review_time"/>
            <el-table-column label="是否显示" width="80" align="center">
                <template #default="{ row }">
                    <el-switch :modelValue='row.status' :active-value="1" :inactive-value="0" :loading="row.statusLoading"
                        :disabled="row.super == 1" @change="handleStatusChange($event, row)">
                    </el-switch>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination background layout="prev, pager, next" :total="total" class="flex 
        justify-center items-center mt-3" :current-page="currenPage" :page-size="limit" @current-change="getData" />

    </el-card>
</template>
<script setup>
import { ref } from 'vue'

import {
    getGoodsCommentList,
    updateGoodsCommentStatus,
    reviewGoodsComment
} from '@/api/goods_comment'

import{toast,showModel,showPrompt} from '@/composables/util.js'

import { useInitTable } from '@/composables/useCommon.js'

//所属角色
const roles = ref([])

//列表，分页，搜索,删除，修改状态
const {
    selectFormRef,
    selectForm,
    resetForm,
    tableData,
    loading,
    currenPage,
    total,
    limit,
    getData,
    handleDelete,
    handleStatusChange
} = useInitTable({
    selectForm: {
        limit:5,
        title: ''
    },
    getList: getGoodsCommentList,
    onGetListSuccess: (res) => {
        loading.value = false
        tableData.value = res.list.map(o => {
            o.statusLoading = false //自定义switch 按钮loading值
            return o
        })
        roles.value = res.roles
        total.value = res.totalCount
    },
    updateStatus: updateGoodsCommentStatus
})

const preserveExpanded = ref(true)

//回复评论
const handelReview=(id)=>{
    showPrompt('请输入回复内容').then(({value})=>{
        reviewGoodsComment(id,value).then(res=>{
            getData()
            toast('回复成功！')
        })
    })
}

const reviewContent=ref()
const showReview=ref(false)
//修改评论
const handleUpdateReview=(id,item)=>{
    reviewContent.value=item.data
    showReview.value=true
}

const handleSubmitReview=(id)=>{
    loading.value=true
    reviewGoodsComment(id,reviewContent.value).then(res=>{
            getData()
            toast('修改成功！')
        }).finally(()=>{
            showReview.value=false
            loading.value=false
        })
}
</script>
<style scoped></style>

