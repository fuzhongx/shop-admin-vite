<template>
    <el-drawer title="订单详情" v-model="dialogVaildate"  size="40%" >
     <el-card shadow="never" class="mb-2">
        <template #header>
        <b>订单详情</b>
        </template>
       <el-form label-width="80px">

        <el-form-item label="订单号">
           {{ OrderDetailDate.no }}
        </el-form-item>

        <el-form-item label="付款方式">
           {{ OrderDetailDate.payment_method=='alipay'? '支付宝支付' : '微信支付'}}
        </el-form-item>

        <el-form-item label="付款时间">
            {{ paid_time}}
        </el-form-item>

        <el-form-item label="创建时间">
            {{ OrderDetailDate.create_time}}
        </el-form-item>

       </el-form>
     </el-card>

     <el-card shadow="never" class="mb-2" v-if="OrderDetailDate.ship_data">
        <template #header>
        <b>发货信息</b>
        </template>

       <el-form label-width="80px">
        <el-form-item label="物流公司">
           {{ OrderDetailDate.ship_data?.express_company }}
        </el-form-item>

        <el-form-item label="物流单号">
            {{ OrderDetailDate.ship_data?.express_no }} 
            <el-button class="ml-2" type="primary" size="small" text 
            @click="handleGetShipInfo(OrderDetailDate.id)" :loading="loading">物流信息</el-button>
        </el-form-item>

        <el-form-item label="发货时间">
            {{ ship_time }}
        </el-form-item>

       </el-form>
     </el-card>

     <el-card shadow="never" class="mb-2">
        <template #header>
        <b>商品信息</b>
        </template>
        <el-form label-width="80px">

       <el-form-item  label-width="0px">
        <div class="goodsLayout">
        <div v-for="(item,index) in OrderDetailDate.order_items">
            <div v-if="item.goods_item" class="flex items-center">
            <el-image  :src="item.goods_item.cover" fit="fill" :lazy="true" class="w-[60px] h-[60px]"></el-image>
            <div class="ml-4">
                <p class="font-bold">{{ item.goods_item?.title }}</p>
                <p>
                    <el-tag type="info" size="small" effect="dark">标准套餐,M</el-tag>
                </p>
                <p class="text-red-400 text-sm"> <b>￥{{ item.price }}</b> <span class="text-gray-400 ml-1">x {{ item.num }}</span></p>
            </div>
            </div>
            <div v-else class="m-auto">
                <el-empty description="商品已被删除" :image-size="50"/>
            </div>
        </div>
       </div>
        </el-form-item>

        <el-form-item label="成交价：">
            <p class="text-red-500">
                ￥{{ OrderDetailDate.total_price }} 
                <span class="text-gray-400">元</span>
            </p>
        </el-form-item>

       </el-form>
     </el-card>
     
     <el-card shadow="never" class="mb-2" v-if="OrderDetailDate.address">
        <template #header>
        <b>收货信息</b>
        </template>

       <el-form label-width="80px">
        <el-form-item label="收货人">
           {{ OrderDetailDate.address.name }}
        </el-form-item>

        <el-form-item label="联系方式">
            {{ OrderDetailDate.address.phone }}
        </el-form-item>

        <el-form-item label="收货地址">
            {{ OrderDetailDate.address.province }}  {{ OrderDetailDate.address.city }}  {{ OrderDetailDate.address.district }}
            {{ OrderDetailDate.address.address }}
        </el-form-item>

       </el-form>
     </el-card>

     <el-card shadow="never" class="mb-2" v-if="OrderDetailDate.refund_status !='pending'">
        <template #header>
        <b>退款信息</b>
        <el-tag  size="small" :type="typeList" effect="dark" style="float: right;">{{ refund_status }}</el-tag>
        </template>
       <el-form label-width="80px">
        <el-form-item label="退款理由">
           {{  refund_status !='未退款'? OrderDetailDate.extra.refund_reason :'null' }}
        </el-form-item>
       </el-form>   
     </el-card>

     <GetShipInfoDrawer ref="ShipInfoDrawerRef"></GetShipInfoDrawer>
    </el-drawer>
    
</template>

<script setup>
import {ref,computed} from 'vue'
import { useDateFormat } from '@vueuse/core'

import GetShipInfoDrawer from './GetShipInfoDrawer.vue';

const dialogVaildate=ref(false)
const loading=ref(false)

const open=()=>dialogVaildate.value=true
const close=()=>dialogVaildate.value=false

const props=defineProps({
    OrderDetailDate:{
        type:Object
    }
})

const ship_time=computed(()=>{
   if( props.OrderDetailDate.ship_data){
    return useDateFormat(props.OrderDetailDate.ship_data.express_time*1000 , 'YYYY-MM-DD HH:mm:ss')
   }else{
    return ''
   }
})

const paid_time=computed(()=>{
   if( props.OrderDetailDate.paid_time){
    return useDateFormat(props.OrderDetailDate.paid_time*1000 , 'YYYY-MM-DD HH:mm:ss')
   }else{
    return ''
   }
})

const refund_status=computed(()=>{
    let opt={
        pending:'未退款',
        applied:'已申请，等待审核',
        processing:'退款中',
        success:'退款成功',
        failed:'退款失败'
    }
    return  props.OrderDetailDate.refund_status? opt[props.OrderDetailDate.refund_status]:''
})

const typeList=computed(()=>{
    let opt={
        pending:'info',
        applied:'primary',
        processing:'primary',
        success:'success',
        failed:'danger'
    }
    return  props.OrderDetailDate.refund_status? opt[props.OrderDetailDate.refund_status]:''
})

const ShipInfoDrawerRef=ref(null)
const handleGetShipInfo=(id)=>{
    loading.value=true
    ShipInfoDrawerRef.value.open(id).finally(()=>loading.value=false)
}



defineExpose({
    open
})
</script>

<style scoped>
.goodsLayout{
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-height: 300px;
    overflow-y: auto;
}
</style>