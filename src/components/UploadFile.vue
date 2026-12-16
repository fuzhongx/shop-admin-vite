<template>
  <el-upload 
  v-model:file-list="fileList" 
  class="upload-demo" 
  accept=".pem" 
  :action=FileUpload 
  :headers="{ token }"
  :data="data" 
  name="file" multiple 
  :on-success="UploadSuccess" 
  :on-error="UploadError">
  <el-button type="primary">点击上传文件</el-button>
    <template #tip>
      {{ cert_client }}
      <div class="el-upload__tip">
        jpg/png files with a size less than 500KB.
      </div>
    </template>
  </el-upload>
</template>

<script setup>
import { FileUpload } from '@/api/sysConfig'
import { ref } from 'vue'
import { getToken } from '@/composables/auto.js'
import { toast } from '@/composables/util.js'


const token = getToken()

defineProps({
  data: {
    type: Object
  },
  cert_client: {
    type: String
  }
})

const fileList = ref([
  {
    name: 'element-plus-logo.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
  {
    name: 'element-plus-logo2.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
])


const emit = defineEmits(['success'])

const UploadSuccess = (response, uploadFile, uploadFiles) => {
  toast('上传成功')
  emit('success', response, uploadFile, uploadFiles)
  fileList.value.push(uploadFile)
}
const UploadError = (error, uploadFile, uploadFiles) => {
  const msg = JSON.parse(error.message).msg
  toast(msg, 'error')
}

</script>