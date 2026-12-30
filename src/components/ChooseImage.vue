<template>
  
    <div class="flex flex-wrap">
        <div class="w-[100px] h-[100px] rounded mr-2" v-if="!Array.isArray(modelValue)">
        <el-image  :src="modelValue" fit="cover"></el-image>
        </div>

        <div  v-else class=" flex flex-wrap">
        <div  class=" mr-2 relative" v-for="(url,index) in modelValue" :key="index">
        <el-image   :src="url" fit="cover" class="w-[100px] h-[100px] rounded" ></el-image>
        <el-icon class="absolute top-1 right-1  bg-white cursor-pointer rounded-full" 
        @click="handleCloseImage(url)"><CircleClose /></el-icon>
        </div>
        </div>
  
    <div class="UnloadImage" @click="open">
        <el-icon>
            <Plus />
        </el-icon>
    </div>

    </div>
   
    <el-dialog title="图片选择" v-model="dialog" width="80%" top="5vh">
        <el-container class="bg-white rounded" style="height: 80vh;">
            <el-header class="image-header">
                <el-button type="primary" size="small" @click="handleOpenCreate">新增图库分类</el-button>
                <el-button type="warning" size="small" @click="handleOpenUpload">上传图片</el-button>
            </el-header>
            <el-container>
                <ImageAside ref="ImageAsideRef" @change="GetChangeAsideID" />
                <ImageMain ref="ImageMainRef" @choose="handleChoose" :limit="limit"/>
            </el-container>
        </el-container>

        <template #footer>
            <span>
                <el-button @click="() => dialog = false">取消</el-button>
                <el-button type="primary" @click="submit">OK</el-button>
            </span>
        </template>
    </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import ImageAside from '@/components/ImageAside.vue'
import ImageMain from '@/components/ImageMain.vue'
import {toast} from '@/composables/util.js'

const dialog = ref(false)

const open = () => dialog.value = true
const close = () => dialog.value = false


const ImageAsideRef = ref(null)

//新增图【ian
const handleOpenCreate = () => {
    ImageAsideRef.value.handleCreateImage()
}

//上传图片
const handleOpenUpload = () => {
    ImageMainRef.value.handleOpenDrawer()
}

const ImageMainRef = ref(null)

//aside传过来的方法
const GetChangeAsideID = (image_class_id) => {
    //调用list主页抛送的方法
    ImageMainRef.value.loadingData(image_class_id)
}

//新增修改上传图片
const props = defineProps({
    modelValue: [String, Array],
    limit:{
        type:Number,
        default:1
    }
})
const emit = defineEmits(['update:modelValue'])

let urls = []
const handleChoose = (chooseImage) => {
    urls=chooseImage.map(o => o.url)
}

const submit = () => {
    let value=[]
    if(props.limit==1){
        value=urls[0]
    }else{
        value=[...props.modelValue,...urls]
        if(value.length>props.limit){
        return toast('最多还能选择'+ (props.limit-props.modelValue.length) + '张图片')
    }
    }
    if(value) {
        emit('update:modelValue', value)
        close()
    }

}

// 删除图片按钮
const handleCloseImage=(url)=>{
    let t=props.modelValue.filter(o=>o!=url)
    emit('update:modelValue', t)
}


</script>
<style scoped>
.UnloadImage {
    @apply flex justify-center items-center;
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    transition: var(--el-transition-duration-fast);
}

.UnloadImage:hover {
    border-color: var(--el-color-primary);
}

.UnloadImage {
    font-size: 28px;
    color: #8c939d;
    width: 100px;
    height: 100px;
}

.image-header {
    border-bottom: 1px solid #eeeeee;
    display: flex;
    align-items: center;
}

.image-aside {
    position: relative;
    border-right: 1px solid #eeeeee;
}

.image-main {
    position: relative;

}

.image-main .top,
.image-aside .top {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 50px;
    overflow-y: auto;

}

.image-main .bottom,
.image-aside .bottom {
    height: 50px;
    position: absolute;
    right: 0;
    left: 0;
    bottom: 0;
    @apply flex justify-center items-center;
}
</style>