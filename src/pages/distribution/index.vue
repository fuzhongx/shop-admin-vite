<template>
    <div>
        <el-row :gutter="20">
            <el-col :lg="6" :md="6" :offset="0" v-for="(item, index) in agenTotal" :key="index">
                <el-card shadow="hover">
                    <div class="flex items-center">
                        <div :style="{ 'background-color': colorList[index].color }" class="iconClass">
                            <el-icon size="20" class="text-white">
                                <component :is="iconList[index].name"></component>
                            </el-icon>
                        </div>
                        <div>
                            <p>{{ item.value }}</p>
                            <p class="text-sm text-gray-400">{{ item.label }}</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-card shadow="never" class="mt-5">
            <el-form :model="selectForm" ref="selectFormRef" :inline="true" @submit.prevent="getData" label-width="80">
                <el-row :gutter="20" class="items-center">
                    <el-col :lg="7" :md="12" :offset="0">
                        <el-form-item label="时间段">
                            <el-radio-group v-model="selectForm.type" size="" style="width: 100%;">
                                <el-radio-button :value="item.key" v-for="item in timeTabs" :key="item.key"
                                    @change="getData">{{ item.name }}</el-radio-button>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                    <el-col :lg="7" :md="12" :offset="0">
                        <el-form-item label="关键字">
                            <el-input style="100%" v-model="selectForm.keyword" placeholder="手机号/邮箱/用户.."
                                clearable></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :lg="7" :md="12" :offset="0" v-if="selectFormShow">
                        <el-form-item label="开始时间">
                            <el-config-provider :locale="zhCn">
                                <el-date-picker style="width: 100%;" v-model="selectForm.starttime" type="datetime"
                                    placeholder="请选择开始时间" format="YYYY-MM-DD" date-format="YYYY-MM-DD"
                                    value-format="YYYY-MM-DD" :show-now=false />
                            </el-config-provider>
                        </el-form-item>
                    </el-col>
                    <el-col :lg="7" :md="12" :offset="0" v-if="selectFormShow">
                        <el-form-item label="结束时间">
                            <el-config-provider :locale="zhCn">
                                <el-date-picker style="width: 100%;" v-model="selectForm.endtime" type="datetime"
                                    placeholder="请选择开始时间" format="YYYY-MM-DD" date-format="YYYY-MM-DD"
                                    value-format="YYYY-MM-DD" :show-now=false />
                            </el-config-provider>
                        </el-form-item>
                    </el-col>

                    <el-col :lg="7" :md="12" v-if="selectFormShow">
                        <el-form-item label="用户类型">
                            <el-select v-model="selectForm.level" clearable filterable style="width:100%">
                                <el-option v-for="item in levelList" :key="item.id" :label="item.value" :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :lg="7" :md="12" :offset="0">
                        <div class="flex justify-end h-[50px]">
                            <el-button type="primary" @click="getData">搜索</el-button>
                            <el-button @click="resetForm">重置</el-button>
                            <el-button @click="openSelectForm" text type="primary">
                                {{ !selectFormShow ? '展开' : '收缩' }}
                                <el-icon>
                                    <ArrowUp v-if="selectFormShow" />
                                    <ArrowDown v-else />
                                </el-icon>
                            </el-button>
                        </div>
                    </el-col>
                </el-row>
            </el-form>

            <el-table :data="tableData" stripe style="width: 100%" height="420" v-loading="loading" class="mt-5">
                <el-table-column label="ID" prop="id" align="center" width="50" />
                <el-table-column label="头像" align="center" width="120">
                    <template #default="{ row }">
                        <el-avatar icon="el-icon-user-solid" size="large" shape="circle" :src="row.avatar"
                            fit="fill"></el-avatar>
                    </template>
                </el-table-column>
                <el-table-column label="用户信息" width="250">
                    <template #default="{ row }">
                        <div>
                            <p>用户：{{ row.username }}</p>
                            <p>昵称：{{ row.nickname }}</p>
                            <p>姓名：{{ row.user_info ? row.user_info.name : '' }}</p>
                            <p>电话：{{ row.phone }}</p>
                            <div>
                                <p>开始时间：{{ row.create_time }}</p>
                                <p>结束时间：{{ row.update_time }}</p>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="推广用户数量" prop="share_num" align="center" width="120" />
                <el-table-column label="订单数量" prop="share_order_num" align="center" width="100" />
                <el-table-column label="订单金额" prop="order_price" align="center" width="100" />
                <el-table-column label="账户佣金" prop="commission" align="center" width="100" />
                <el-table-column label="已提现金额" prop="cash_out_price" align="center" width="100" />
                <el-table-column label="提现次数" prop="cash_out_time" align="center" width="100" />
                <el-table-column label="未提现金额" prop="no_cash_out_price" align="center" width="100" />
                <el-table-column label="操作" align="center" fixed="right" min-width="120">
                    <template #default="{ row }">
                        <el-button class="px-0" type="primary" size="small" text @click="handleOpen(row.id)">推广人</el-button>
                        <el-button class="px-0" type="primary" size="small" text
                            @click="handleUserOpen(row.id)">推广订单</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <el-pagination background layout="prev, pager, next" :total="total" class="flex 
        justify-center items-center mt-3" :current-page="currenPage" :page-size="limit" @current-change="getData" />
        </el-card>
        <dataDrawear ref="dataDrawearRef" :title="title"></dataDrawear>
    </div>
</template>
<script setup>
import { ref } from 'vue'
import { getAgentTotal, getAgentList } from '@/api/distribution'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
import dataDrawear from './composables/dataDrawear.vue'

import { useInitTable } from '@/composables/useCommon.js'


//分销数据统计
const agenTotal = ref(null)
getAgentTotal().then(res => {
    agenTotal.value = res.panels
})

//icon
let iconList = [
    { name: 'User' },
    { name: 'ShoppingCart' },
    { name: 'Discount' },
    { name: 'Timer' },
]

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

//color
let colorList = [{
    id: '1',
    color: 'blue'
},
{
    id: '2',
    color: 'orange'
},
{
    id: '3',
    color: 'green'
}, {
    id: '4',
    color: 'indigo'
}]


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
        keyword: '',
        type: 'all',
        timer: null,
        starttime: '',
        endtime: '',
        level: 1,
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



//展开按钮
const selectFormShow = ref(false)
const openSelectForm = () => {
    selectFormShow.value = !selectFormShow.value
}


const dataDrawearRef = ref(null)
const title = ref()

const title1 = ref('推广人列表')
const title2 = ref('推广订单')

const handleOpen = (id) => {
    title.value = '推广人列表'
    dataDrawearRef.value.open(id, title1.value)
}

const handleUserOpen = (id) => {
    title.value = '推广订单'
    dataDrawearRef.value.open(id, title2.value)
}

</script>
<style scoped>
.iconClass {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 36px;
    height: 36px;
    margin-right: 10px;
    border-radius: 50%;
}
</style>