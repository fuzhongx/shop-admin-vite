<template>
    <div>
        <el-drawer title="推广人列表" v-model="dialogDrawer" size="70%">
            <el-form :model="selectForm" ref="selectFormRef" :inline="false" @submit.prevent="getData">
                <el-row :gutter="20" class="items-center">
                    <el-col :offset="0">
                        <el-form-item label="时间段">
                            <el-radio-group v-model="selectForm.type" size="">
                                <el-radio-button :value="item.key" v-for="item in timeTabs" :key="item.key"
                                    @change="getData">{{
                                        item.name }}</el-radio-button>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                    <el-col :offset="0">
                        <el-form-item label="开始时间">
                            <el-config-provider :locale="zhCn">
                            <el-date-picker style="width: 25%;" v-model="selectForm.starttime" type="datetime" placeholder="请选择开始时间"
                                format="YYYY-MM-DD" 
                                date-format="YYYY-MM-DD"
                                value-format="YYYY-MM-DD"
                                :show-now=false />
                                </el-config-provider>
                        </el-form-item>
                    </el-col>
                    <el-col :offset="0">
                        <el-form-item label="结束时间">
                            <el-config-provider :locale="zhCn">
                            <el-date-picker style="width: 25%;" v-model="selectForm.endtime" type="datetime" placeholder="请选择开始时间"
                                format="YYYY-MM-DD" 
                                date-format="YYYY-MM-DD"
                                value-format="YYYY-MM-DD"
                                :show-now=false />
                                </el-config-provider>
                        </el-form-item>
                    </el-col>

                    <el-col :offset="0">
                        <el-form-item label="用户类型">
                            <el-radio-group v-model="selectForm.level">
                                <el-radio-button :value="item.id" v-for="item in levelList" :key="item.id"
                                    @change="getData">{{ item.value }}</el-radio-button>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>

                    <el-col :offset="0">
                        <div>
                            <el-button type="primary" @click="getData">搜索</el-button>
                            <el-button @click="getData">重置</el-button>
                        </div>
                    </el-col>
                </el-row>
            </el-form>


            <el-table :data="tableData" stripe style="width: 100%" height="500" v-loading="loading" class="mt-5">
                <el-table-column label="ID" prop="id" align="center" />
                <el-table-column label="头像" align="center">
                    <template #default="{ row }">
                        <el-avatar icon="el-icon-user-solid" size="large" shape="circle" :src="row.avatar"
                            fit="fill"></el-avatar>
                    </template>
                </el-table-column>
                <el-table-column label="用户信息" prop="username" align="center" />
                <el-table-column label="推广数" prop="share_num" align="center" />
                <el-table-column label="推广订单数量" prop="share_order_num" align="center" />
                <el-table-column label="绑定时间" prop="create_time" align="center" />
            </el-table>

            <el-pagination background layout="prev, pager, next" :total="total" class="flex 
        justify-center items-center mt-3" :current-page="currenPage" :page-size="limit" @current-change="getData" />
        </el-drawer>

    </div>
</template>

<script setup>

import { ref,watch } from 'vue'
import { getAgentList } from '@/api/distribution'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
import { useInitTable } from '@/composables/useCommon.js'

// 时间段
let timeTabs = [
    {
        key: 'all',
        name: '全部'
    },
    {
        key: 'today',
        name: '今天'
    },
    {
        key: 'yesterday',
        name: '昨天'
    },
    {
        key: 'last7days',
        name: '最近7天'
    },
]

// 用户类型
let levelList = [
    {
        id: 0,
        value: '全部'
    },
    {
        id: 1,
        value: '一级推广'
    },
    {
        id: 2,
        value: '二级推广'
    },

]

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
} = useInitTable({
    selectForm: {
        type: 'all',
        starttime: '',
        endtime: '',
        level: 0,
        user_id: null
    },
    getList: getAgentList,
    onGetListSuccess: (res) => {
        loading.value = false
        tableData.value = res.list.map(o => {
            o.statusLoading = false //自定义switch 按钮loading值
            return o
        })
        total.value = res.totalCount
    },
})

//打开弹框
const dialogDrawer = ref(false)
const open = (id) => {
    selectForm.user_id = id
    dialogDrawer.value = true
    getData()
}

if(dialogDrawer.value=true){
    watch(dialogDrawer,(oldValue,newValue)=>{
    console.log(oldValue,newValue);
    selectFormRef.value.resetFields()
})
}


defineExpose({
    open
})
</script>