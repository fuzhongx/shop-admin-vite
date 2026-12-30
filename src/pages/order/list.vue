<template>
    <div>
        <el-tabs v-model="selectForm.tab" class="demo-tabs" @tab-change="getData">
            <el-tab-pane :label="item.name" :name="item.key" v-for="(item, index) in tabBars" :key="index"></el-tab-pane>
        </el-tabs>

        <el-card shadow="never">
            <template #header>
                <el-form :model="selectForm" ref="selectFormRef" label-width="80" :inline="true" @submit.prevent="getData">
                    <el-row :gutter="20" class="items-center">
                        <el-col :lg="6" :offset="0">
                            <el-form-item label="订单编号">
                                <el-input v-model="selectForm.no" placeholder="订单编号" clearable></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :lg="6" :offset="0" v-if="selectFormShow">
                            <el-form-item label="收货人">
                                <el-input v-model="selectForm.name" placeholder="收货人" clearable></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :lg="6" :offset="0"  v-if="selectFormShow">
                            <el-form-item label="手机号">
                                <el-input v-model="selectForm.phone" placeholder="手机号" clearable></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :lg="6" :offset="0"  v-if="selectFormShow">
                            <el-form-item label="开始时间">
                                <el-config-provider :locale="zhCn">
                                <el-date-picker
                                    style="width: 100%;"
                                    v-model="selectForm.starttime"
                                    type="date"
                                    value-format="YYYY-MM-DD"
                                    placeholder="开始时间"
                                />
                                </el-config-provider>
                            </el-form-item>
                        </el-col>
                        <el-col :lg="6" :offset="0"  v-if="selectFormShow">
                            <el-form-item label="结束时间">
                                <el-config-provider :locale="zhCn">
                                <el-date-picker
                                    style="width: 100%;"
                                    v-model="selectForm.endtime"
                                    type="date"
                                    value-format="YYYY-MM-DD"
                                    placeholder="结束时间"
                                />
                                </el-config-provider>
                            </el-form-item>
                        </el-col>

                        <el-col :lg="6" :offset="0">
                            <div class="flex justify-end h-[50px]">
                                <el-button type="primary" @click="getData">搜索</el-button>
                                <el-button @click="resetForm">重置</el-button>
                                <el-button @click="openSelectForm" text  type="primary">
                                {{ !selectFormShow? '展开' : '收缩' }}
                                <el-icon>
                                    <ArrowUp v-if="!selectFormShow"/>
                                    <ArrowDown v-else/>
                                </el-icon>
                                </el-button>
                            </div>
                        </el-col>
                    </el-row>
                </el-form>

                <!-- 刷新和新增 -->
                <ListHeader  @refresh="getData" @delete="handleDeleteMuitiSelection" @download="handleExportExcel"  :layout="['delete', 'refresh','download']"  />
            </template>

            <el-table :data="tableData" stripe style="width: 100%"   height="400" v-loading="loading" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="50" />
                <el-table-column prop="content" label="商品" width="380" >
                    <template #default="{row}">
                        <div class="goodsStyle" >
                            <div>
                                <p>订单号：</p>
                                <p>{{ row.no }}</p>
                            </div>
                            <div>
                                <p>下单时间：</p>
                                <p>{{  row.create_time  }}</p>
                            </div>
                        </div>
                        <div v-for="(item,index) in row.order_items" :key="index" class="flex">
                            <div class="flex  items-center">
                            <p v-if="row.order_items.length!=1" :class="item.goods_item? 'indexStyle' :'indexStyle2'">{{ index+1 }} </p>
                            <template v-if="item.goods_item">
                            <el-image :src=" item.goods_item.cover" fit="cover" class="w-[30px] h-[30px]"></el-image>
                             <p class="ml-2 text-blue-300">{{ item.goods_item.title}}</p>
                             </template>
                             <template v-else>
                                <p class="text-sm text-gray-300">暂无此商品信息</p>
                             </template>
                            </div>
                        </div>
                    </template>
                </el-table-column>
               
                <el-table-column label="实付款" prop="total_price" align="center" width="120" />

                <el-table-column label="买家"  align="center" width="200">
                   <template #default="{row}">
                        <p>{{ row.user.username }}</p>
                        <p>(用户ID : {{ row.user.id }})</p>
                </template>
                </el-table-column>

                <el-table-column label="交易状态" width="250">
                <template #default="{row}">
                    <p>付款状态：
                        <el-tag v-if="row.payment_method=='wechart'" type="success" size='small'  effect="dark">微信支付</el-tag>
                        <el-tag v-if="row.payment_method=='alipay'" type="success"  size="small"  effect="dark">支付宝支付</el-tag>
                        <el-tag v-else type="info" size="small"  effect="dark">未支付</el-tag>    
                    </p>
                    <p>发货状态:
                        <el-tag class="ml-3"  :type="row.ship_data? 'success':'info'"  size="small" effect="dark">{{ row.ship_data? '已发货' : '未发货' }}</el-tag>
                    </p>
                    <p>收货状态:
                        <el-tag class="ml-3" :type="row.ship_status=='received'? 'success':'info'" size="small"   effect="dark">{{ row.ship_status=='received'? '已收货' : '未收货' }}</el-tag>
                    </p>
                </template>
                </el-table-column>

                <el-table-column label="操作" align="center" fixed="right">
                    <template #default="{ row }">
                    <el-button  type="primary" text @click="openOrderDetail(row) ">订单详情</el-button>
                    <el-button  v-if="selectForm.tab=='noship'" type="primary" text @click="handleShipMent(row.id)">订单发货</el-button>
                    <el-button  v-if="selectForm.tab=='refunding'" type="primary" text @click="handleRefund(row.id,1)">同意退款</el-button>
                    <el-button  v-if="selectForm.tab=='refunding'" type="primary" text @click="handleRefund(row.id,0)">拒绝退款</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <el-pagination background layout="prev, pager, next" :total="total" class="flex 
        justify-center items-center mt-3" :current-page="currenPage" :page-size="limit" @current-change="getData" />
           
        </el-card>

        <ExportExcel ref="ExportExcelRef" :tabBars="tabBars"></ExportExcel>
        <OrderDetailDrawer ref="OrderDetailDrawerRef" :OrderDetailDate="OrderDetailDate" />
        <shipMentDrawer ref="shipMentDrawerRef"/>
    </div>
</template>
<script setup>
import { ref } from 'vue'

import {
    getOrderList,
    deleteOrder,
    agreeOrRefund
} from '@/api/order'

import{toast,showModel,showPrompt} from '@/composables/util.js'

import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
import ListHeader from '@/components/ListHeader.vue'
import ExportExcel from '@/pages/order/composables/ExportExcel.vue'
import OrderDetailDrawer from './composables/OrderDetailDrawer.vue'
import shipMentDrawer from './composables/shipMentDrawer.vue'

import { useInitTable } from '@/composables/useCommon.js'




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
    handleSelectionChange,
    handleDeleteMuitiSelection
} = useInitTable({
    selectForm: {
        name: '',
        tab: 'all',
        no:'', //订单号
        starttime:'',	//开始时间
        endtime:'',  //结束时间
        phone: null,  //手机号
        limit: 10
    },
    getList: getOrderList,
    onGetListSuccess: (res) => {
        loading.value = false
        tableData.value = res.list.map(o => {
            o.statusLoading = false //自定义switch 按钮loading值
            return o
        })
        console.log(tableData.value);
        total.value = res.totalCount
    },
    delete: deleteOrder,
})

//导航栏
const tabBars = ref([
    {
        key: 'all',
        name: '全部'
    },
    {
        key: 'nopay',
        name: '待支付'
    },
    {
        key: 'noship',
        name: '待发货'
    },
    {
        key: 'shiped',
        name: '待收货'
    },
    {
        key: 'received',
        name: '已收货'
    },
    {
        key: 'finish',
        name: '已完成'
    },
    {
        key: 'closed',
        name: '已关闭'
    },
    {
        key: 'refunding',
        name: '退款中'
    },

])

const selectFormShow=ref(false)

const openSelectForm=()=>{
    selectFormShow.value=!selectFormShow.value
}

const ExportExcelRef=ref(null)
const handleExportExcel=(row)=>{
    ExportExcelRef.value.open()
}

//订单详情
const OrderDetailDrawerRef=ref(null)
const OrderDetailDate=ref()
const openOrderDetail=(row)=>{
    OrderDetailDate.value=row
    OrderDetailDrawerRef.value.open()
    console.log(row);
}

//同意or拒绝付款
const handleRefund=(id,agree)=>{
   (agree? showModel('是否同意该订单退款...') : showPrompt('请输入退款理由'))
   .then(({value})=>{
    let data={agree}
    if(!agree){
        data.disagree_reason=value
    }
    agreeOrRefund(id,data).then(()=>{
        getData()
        toast('提交成功')
    })
   })
}

//订单发货
const shipMentDrawerRef=ref(null)
const handleShipMent=(id)=>{
    shipMentDrawerRef.value.open(id)
}


</script>
<style scoped>
.goodsStyle{
    display: flex;
    justify-content: space-between;
}
.indexStyle{
    width:15px;
    height:15px;
    color:red;
    font-size:10px;
    border-radius:50%;
    border:1px solid #4f4d4d;
    margin-right:8px;
    display:flex;
    justify-content:center;
    align-items:center;
}
.indexStyle2{
    width:15px;
    height:15px;
    color:gray;
    font-size:10px;
    border-radius:50%;
    border:1px solid #4f4d4d;
    margin-right:8px;
    display:flex;
    justify-content:center;
    align-items:center;
}
</style>

