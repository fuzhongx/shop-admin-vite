<template>
    <el-drawer title="订单发货" v-model="dialogVaildate" size="30%">
        <el-form :model="form" label-width="80px" >
            <el-form-item label="快递公司">
                <el-select v-model="form.express_company"  placeholder="请选择快递公司" clearable filterable style="width: 50%;">
                    <el-option v-for="item in shipList"
                        :key="item.id"
                        :label="item.name"
                        :value="item.name">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="快递单号">
                <el-input v-model="form.express_no" placeholder="快递单号" style="width: 80%;"></el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="onSubmit" :loading="loading">保存</el-button>
            </el-form-item>
        </el-form>
        
    </el-drawer>
</template>
<script setup>
import { ref,reactive } from 'vue'
import {shipMent,getShipList} from '@/api/order.js'
import{toast} from '@/composables/util.js'


const dialogVaildate = ref(false)
const shipId = ref()
const loading=ref(false)

const form=reactive({
    express_company:'',
    express_no:''
})

const shipList=ref([])

const open = (id) => {
    shipId.value=id
    getShipList().then(res=>{
        console.log(res);
        shipList.value=res.list
        dialogVaildate.value = true
    })

}
const close = () => {
    dialogVaildate.value = false
}

const onSubmit=()=>{
    loading.value=true
    shipMent( shipId.value,form).then(res=>{
        toast('订单发货成功')
    }).finally(()=>{
        close ()
        loading.value=false
    })
}

defineExpose({
    open
})
</script>