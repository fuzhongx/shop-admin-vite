<template>
    <el-drawer title="物流信息" v-model="dialogVaildate" direction="rtl" size="50%">
    <el-card shadow="never" class="border-0">
        <template #header>
        <div class="flex items-center">

           <div>
            <el-image :src="ShipInfoData.logo" fit="fill" :lazy="true" 
            class="ShipLogo"></el-image>
           </div>

           <div>
            <p>物流公司：{{ ShipInfoData.typename }}</p>
            <p>物流单号：{{ShipInfoData.number  }}</p>
           </div>

        </div>
        </template>
       <div>
        <el-timeline>
            <el-timeline-item
            v-for="(item,index) in ShipInfoData.list"
            :key="index"
            :timestamp="item.time"
            placement="top"
            >
            {{ item.status}}
            </el-timeline-item>
        </el-timeline>
       </div>
    </el-card>
    
    </el-drawer>
    
</template>

<script setup>
import {ref} from 'vue'

import {getShipInfo} from '@/api/order.js'

const dialogVaildate=ref(false)
const ShipInfoData=ref({})

const open=(id)=>{
   return getShipInfo(id).then(res=>{
        ShipInfoData.value=res.result
        console.log(res.result);
        dialogVaildate.value=true
    })
}
const close=()=>{
    dialogVaildate.value=false
}

defineExpose({
    open
})
</script>
<style scoped>
.ShipLogo{
    @apply w-[70px] h-[60px] mr-3 rounded;
    border:1px solid #ededed
}
</style>