<template>
  <div>
    <el-card shadow="never" :body-style="{ padding: '20px' }">
      <el-tabs class="demo-tabs" v-model="changeLayout">
        <el-tab-pane :label="item.name" :name="item.key" v-for="(item, index) in tabBars" :key="index"
          @click="() => changeLayout = item.key"></el-tab-pane>
      </el-tabs>
      <!-- 注册与访问 -->
      <template v-if="changeLayout == 1">
        <el-card shadow="never">
          <template #header>
            <div class="flex justify-between items-center">
              <span class="font-bold">支付方式</span>
              <span>操作</span>
            </div>
          </template>
          <div class="flex justify-between items-center" v-for="item in tableData" :key=item.key>
            <div class="flex justify-between items-center p-2">
              <el-image :src="item.src" fit="fill" class="w-[50px] h-[50px]"></el-image>
              <div class="ml-2 text-gray-500">
                <p>{{ item.name }}</p>
                <small>{{ item.desc }}</small>
              </div>
            </div>
            <div>
              <el-button type="primary" text size="small" @click="handelSet(item)">配置</el-button>
            </div>
          </div>
        </el-card>
      </template>

      <!-- 上传设置 -->
      <template v-if="changeLayout == 2">
        <el-form :model="form" ref="formRef" label-width="150px">
          <el-form-item label="默认上传方式" label-width="230px">
            <el-radio v-model="form.upload_method" value="oss">阿里oss</el-radio>
          </el-form-item>
          <el-form-item>
            <el-form :model="form.upload_config" label-width="80px">
              <el-form-item label="Bucket">
                <el-input v-model="form.upload_config.Bucket"></el-input>
              </el-form-item>
              <el-form-item label="ACCESS_KEY">
                <el-input v-model="form.upload_config.ACCESS_KEY"></el-input>
              </el-form-item>
              <el-form-item label="SECRET_KEY">
                <el-input v-model="form.upload_config.SECRET_KEY"></el-input>
              </el-form-item>
              <el-form-item label="空间域名">
                <el-input v-model="form.upload_config.http" style="position: relative;">
                  <template #prefix>http</template>
                </el-input>
                <span class="text-gray-400 w-[200px] px-1 text-xs" style="position: absolute; left:100%;">
                  请补全https://或http://</span>
              </el-form-item>
            </el-form>
          </el-form-item>
        </el-form>
      </template>
    </el-card>
    <FromDrawer :title="setTitle + '配置'" ref="FromDrawerRef" @submit="submit">

      <!-- 支付宝支付配置 -->
      <el-form :model="form" ref="formRef" label-width="80px" :inline="false" v-if="setTitle=='支付宝支付'">
        <el-form-item label="app_id">
          <el-input v-model="form.alipay.app_id"></el-input>
        </el-form-item>
        <el-form-item label="公钥">
          <el-input v-model="form.alipay.ali_public_key" type="textarea" :rows="4"></el-input>
        </el-form-item>
        <el-form-item label="私钥">
          <el-input v-model="form.alipay.private_key" type="textarea" :rows="4"></el-input>
        </el-form-item>
      </el-form>

      <!-- 微信支付配置 -->
      <el-form :model="form" ref="formRef" label-width="120px" :inline="false" v-else>
        <el-form-item label="公众号APPID">
          <el-input v-model="form.alipay.app_id"></el-input>
        </el-form-item>
        <el-form-item label="小程序APPID">
          <el-input v-model="form.wxpay.miniapp_id" ></el-input>
        </el-form-item>
        <el-form-item label="小程序secret">
          <el-input v-model="form.wxpay.secret" ></el-input>
        </el-form-item>
        <el-form-item label="appid">
          <el-input v-model="form.wxpay.appid" ></el-input>
        </el-form-item>
        <el-form-item label="商户号">
          <el-input v-model="form.wxpay.mch_id" ></el-input>
        </el-form-item>
        <el-form-item label="API秘钥">
          <el-input v-model="form.wxpay.key" ></el-input>
        </el-form-item>
        <el-form-item label="cert_client">
          <el-upload
            v-model:file-list="fileList"
            class="upload-demo"
            :action=FileUpload
            :headers="{ token }" 
            name="file"
            multiple
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            :limit="5"
            :on-exceed="handleExceed"
            :on-change="handleChange"
          >
            <el-button type="primary">Click to upload</el-button>
            <template #tip>
              <div class="el-upload__tip">
                jpg/png files with a size less than 500KB.
              </div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="cert_key">
          <el-input v-model="form.wxpay.cert_key"></el-input>
        </el-form-item>
      </el-form>
    </FromDrawer>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { getSysConfig, updateSysConfig,FileUpload } from '@/api/sysConfig'
import FromDrawer from '@/components/FromDrawer.vue'
import { toast } from '@/composables/util.js'
import {getToken} from '@/composables/auto.js'

const token=getToken()

const formRef = ref(null)
const changeLayout = ref(1)
const FromDrawerRef = ref(null)
const form = reactive({})

let tabBars = [
  {
    key: 1,
    name: '支付设置'
  },
  {
    key: 2,
    name: '购物设置'
  }
]

// let 支付方式
let tableData = [
  {
    name: '微信支付',
    desc: '该系统支持微信网页支付和扫码支付',
    src: 'https://pic.rmb.bdstatic.com/bjh/events/cd8312cac14bc43732f00675a45e75d16682.jpeg',
    key: 'wxpay'
  },
  {
    name: '支付宝支付',
    desc: '该系统支持即时到账接口',
    src: 'https://b0.bdstatic.com/31328e10167d2523678c9125af7d9bb0.jpg',
    key: 'alipay'
  },
]

const getData = () => {
  getSysConfig().then(res => {
    // 如果是 reactive，需要重新赋值所有属性
    Object.keys(form).forEach(key => delete form[key]);
    Object.assign(form, res);
  })
}
getData()

const setTitle = ref()
const handelSet = (row) => {
  setTitle.value = row.name
  FromDrawerRef.value.open()
}

const submit = () => {
  FromDrawerRef.value.showLoading()
  updateSysConfig(form).then(res => {
    toast('修改成功')
    getData()
  }).finally(() => {
    FromDrawerRef.value.hideLoading()
    FromDrawerRef.value.close()
  })
}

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

const handleRemove = (file, uploadFiles) => {
  console.log(file, uploadFiles)
}
const handlePreview= (uploadFile) => {
  console.log(uploadFile)
}
const handleExceed= (files, uploadFiles) => {
  ElMessage.warning(
    `The limit is 3, you selected ${files.length} files this time, add up to ${
      files.length + uploadFiles.length
    } totally`
  )
}
const handleChange= (uploadFile, uploadFiles) => {
  fileList.value = fileList.value.slice(-3)
}
const beforeRemove = (uploadFile, uploadFiles) => {
  return ElMessageBox.confirm(
    `Cancel the transfer of ${uploadFile.name} ?`
  ).then(
    () => true,
    () => false
  )
}

</script>