<template>
  <div>
    <el-card shadow="never" :body-style="{ padding: '20px' }">
      <el-tabs class="demo-tabs" v-model="changeLayout">
        <el-tab-pane :label="item.name" :name="item.key" v-for="(item, index) in tabBars" :key="index"
          @click="() => changeLayout = item.key"></el-tab-pane>
      </el-tabs>
      <!-- 支付设置 -->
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
              <el-button type="primary" text  @click="handelSet(item)">配置</el-button>
            </div>
          </div>
        </el-card>
      </template>

      <!-- 购物设置 -->
      <template v-if="changeLayout == 2">
        <el-form :model="form" ref="formRef" label-width="150px">

              <el-form-item label="未支付订单">
                <el-input-number controls-position="right"
                v-model="form.close_order_minute"  :min="0" :max="10000" :step="1" :controls="true">
                  <template #append>分钟后自动关闭</template>
                </el-input-number>
                <p style="width: 100%;"></p>
                <p class=" text-xs text-gray-300">订单下单未付款，n分钟后自动关闭，设置为0不自动关闭</p>
              </el-form-item>

              <el-form-item label="已发货订单">
                <el-input v-model="form.auto_received_day" style="width: 30%;">
                  <template #append>天内自动确认收货</template></el-input>
                <p style="width: 100%;"></p>
                <p class=" text-xs text-gray-300">如果在期间内为未确定收货，系统自动完成收货，设置0不自动收货</p>
              </el-form-item>

              <el-form-item label="已完成订单">
                <el-input v-model="form.after_sale_day" style="width: 30%;">
                <template #append>天内允许需售后</template>
                </el-input>
                <p style="width: 100%;"></p>
                <p class=" text-xs text-gray-300">订单完成后，用户在n天内可发起售后申请，设置0不允许售后申请</p>
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="submit"  v-loading="loading">保存</el-button>
              </el-form-item>

        </el-form>
      </template>
    </el-card>
    <FromDrawer :title="setTitle + '配置'" ref="FromDrawerRef" @submit="submit">

      <!-- 支付宝支付配置 -->
      <el-form :model="form" ref="formRef" label-width="80px" :inline="false" v-if="setTitle == '支付宝支付'">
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
          <el-input v-model="form.wxpay.miniapp_id"></el-input>
        </el-form-item>
        <el-form-item label="小程序secret">
          <el-input v-model="form.wxpay.secret"></el-input>
        </el-form-item>
        <el-form-item label="appid">
          <el-input v-model="form.wxpay.appid"></el-input>
        </el-form-item>
        <el-form-item label="商户号">
          <el-input v-model="form.wxpay.mch_id"></el-input>
        </el-form-item>
        <el-form-item label="API秘钥">
          <el-input v-model="form.wxpay.key"></el-input>
        </el-form-item>
        <el-form-item label="cert_client">
          <el-upload 
           class="upload-demo"
           accept=".pem" 
           :action=FileUpload 
           :headers="{ token }"
           multiple 
           :on-success="uploadClientSuccess" 
           :on-error="UploadError">
            <el-button type="primary">点击上传文件</el-button>
            <template #tip>
              <p class="text-red-500 mt-2">{{  form.wxpay.cert_client?  form.wxpay.cert_client : '未配置文件' }}</p>
              <div class="el-upload__tip">
                示例：Desktop\apiclient_cert.pem
              </div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="cert_key">
          <el-upload 
           class="upload-demo"
           accept=".pem" 
           :action=FileUpload 
           :headers="{ token }"
           multiple 
           :on-success="uploadKeySuccess" 
           :on-error="UploadError">
            <el-button type="primary">点击上传文件</el-button>
            <template #tip>
              <p class="text-red-500 mt-2">{{  form.wxpay.cert_key?  form.wxpay.cert_key : '未配置文件' }}</p>
              <div class="el-upload__tip">
                示例：Desktop\apiclient_cert.pem
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
    </FromDrawer>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { getSysConfig, updateSysConfig, FileUpload } from '@/api/sysConfig'
import FromDrawer from '@/components/FromDrawer.vue'
import UploadFile from '@/components/UploadFile.vue'
import { toast } from '@/composables/util.js'
import { getToken } from '@/composables/auto.js'

const token=getToken()

const loading=ref(false)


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

const uploadClientSuccess = (respose, uploadFile, uploadFiles) => {
  form.wxpay.cert_client = respose.data
}

const uploadKeySuccess = (respose, uploadFile, uploadFiles) => {
  form.wxpay.cert_key = respose.data
}


const UploadError = (respose, uploadFile, uploadFiles) => {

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

</script>