<template>
    <el-drawer title="设置轮播图" v-model="dialogVisible" direction="rtl" size="50%" destroy-on-close>
        <ChooseImage v-model="form.banners" :limit="9"></ChooseImage>
        <el-button class="mt-3" type="primary" size="default" @click="submit" :loading="loading">保存</el-button>
        
    </el-drawer>
    
</template>

<script setup>
import {ref,reactive} from 'vue'
import ChooseImage from '@/components/ChooseImage.vue'
import {setGoodsImage,readGoods} from '@/api/goods'

defineProps({
    limit:Number
})

const dialogVisible=ref(null)
const form=reactive({
    banners:[]
})

const loading=ref(false)
const openShowLoading=()=>loading.value=true
const openHideLoading=()=>loading.value=false

const goodsId=ref()
const open=(row)=>{
    goodsId.value=row.id
     return readGoods( goodsId.value).then(res=>{
        form.banners=res.goodsBanner.map(o=>o.url)
        dialogVisible.value=true
    })

}

const close=()=> dialogVisible.value=false

const emit=defineEmits(['submit'])
const submit=()=>{
    emit('submit', goodsId.value, form.banners)
}

defineExpose({
    open,
    close,
    openShowLoading,
    openHideLoading
})
</script>