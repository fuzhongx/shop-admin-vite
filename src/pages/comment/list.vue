<template>
    <el-card shadow="never">
        <template #header>
            <el-form :model="selectForm" ref="selectFormRef" :inline="true" @submit.prevent="getData">
                <el-row :gutter="20" class="items-center">
                    <el-col :lg="16" :md="12" :offset="0" class="flex items-center">
                        <el-form-item label="商品标题" class="text-black">
                            <el-input v-model="selectForm.title" placeholder="商品标题" clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :lg="8" :md="12" :offset="0">
                        <div class="flex justify-end">
                            <el-button type="primary" @click="getData">搜索</el-button>
                            <el-button @click="resetForm">重置</el-button>
                        </div>
                    </el-col>
                </el-row>
            </el-form>
        </template>

        <el-table :data="tableData" stripe style="width: 100%"  height="500" v-loading="loading">
            <el-table-column label="ID" align="center" prop="id" width="80" />
            <el-table-column prop="content" label="商品">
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
            <el-table-column label="评价信息">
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
} from '@/api/goods_Comment'

import ListHeader from '@/components/ListHeader.vue'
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


</script>
<style scoped></style>

