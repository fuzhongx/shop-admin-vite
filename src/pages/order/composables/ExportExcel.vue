<template>
    <el-drawer title="导出订单" v-model="diloadVoidate" size="30%">
        <el-form :model="form"  label-width="80px" :inline="false" >
            <el-form-item label="订单类型">
               <el-select v-model="form.tab"  placeholder="订单类型" style="width: 50%;" clearable>
                <el-option v-for="item in tabBars"
                    :key="item.key"
                    :label="item.name"
                    :value="item.key">
                </el-option>
               </el-select>
               
            </el-form-item>
            <el-form-item label="时间范围">
                <el-config-provider :locale="zhCn">
                <el-date-picker
                    v-model="timeList"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间"
                    value-format="YYYY-MM-DD"
                />
                </el-config-provider>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="onSubmit">导出</el-button>
            </el-form-item>
        </el-form>
        
    </el-drawer>
    
</template>
<script setup>
import {ref,reactive} from 'vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
import {ExportOrderDate} from '@/api/order.js'

const diloadVoidate=ref(false)

const open=()=>diloadVoidate.value=true
const close=()=>diloadVoidate.value=false

const timeList=ref([])
const form=reactive({
 tab:null,
 starttime:'',
 endtime:''
})

defineProps({
    tabBars:{
        type:Array
    }
})

defineExpose({
    open
})


const onSubmit=()=>{
    timeFun()
    ExportOrderDate(form).then(data=>{
     let url= window.URL.createObjectURL(new Blob([data]))  //获取数据路径
     let link= document.createElement('a')
     link.style.display='none'
     link.href=url  //数据地址赋值到a跳转标签
     let filename=(new Date()).getTime() + '.xlsx' //文件命名
     link.setAttribute('download',filename) //设置标签属性
     document.body.appendChild(link) //添加好的a标签插入到body里面
     link.click() //出发点击下载文件
     close()
    })
}

function timeFun() {
   form.starttime=timeList.value[0]
   form.endtime=timeList.value[1]
}
</script>