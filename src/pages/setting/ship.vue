<template>
    <div>
      <el-card shadow="never">
       <el-form :model="formData" ref="formRef"  label-width="120px" :inline="false">
        <el-form-item label="物流查询Key">
            <el-input v-model="formData.ship" style="width: 50%;"></el-input>
            <small class="text-gray-400 ml-2">用于查询物流信息，接口申请 (仅供参考)</small>
        </el-form-item>
        <el-form-item>
            <el-button type="primary" @click="submit" v-loading="loading">保存</el-button>
        </el-form-item>
       </el-form>
       
      </el-card>
      
    </div>
</template>

<script setup>
import {ref,reactive} from  'vue'
import { getSysConfig, updateSysConfig } from '@/api/sysConfig'
import { toast } from '@/composables/util.js'

const formRef=ref(null)
const formData=reactive({})

const loading=ref(false)

const getData=()=>{
    getSysConfig().then(res=>{
        Object.keys(formData).forEach(key=>delete formData[key])
        Object.assign(formData,res)
    })
}

getData()

const submit = () => {
    loading.value=true
  updateSysConfig(formData).then(res => {
    toast('修改成功')
    getData()
  }).finally(() => {
    loading.value=false
  })
}

</script>