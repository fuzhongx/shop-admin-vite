<template>
    <el-drawer title="设置轮播图" v-model="dialogVisible" direction="rtl" size="50%" destroy-on-close>
        <ChooseImage v-model="form.banners">
        
        </ChooseImage>
    </el-drawer>
    
</template>

<script setup>
import {ref,reactive} from 'vue'
import ChooseImage from '@/components/ChooseImage.vue'
import {setGoodsImage,readGoods} from '@/api/goods'

const dialogVisible=ref(null)
const form=reactive({
    banners:[]
})

const goodsId=ref()
const open=(row)=>{
    goodsId.value=row.id
    readGoods( goodsId.value).then(res=>{
        form.banners=res.goodsBanner.map(o=>o.url)
    })
    dialogVisible.value=true
}


defineExpose({
    open
})
</script>