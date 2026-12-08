<template>
  <el-card shadow="never">
    <!-- 基础设置 -->
    <div>
      <h1 class="h-[45px] bg-gray-400 p-4 flex items-center text-white mb-3">基础设置</h1>
      <el-form :model="form" ref="formRef" label-width="180px" :inline="false">

        <el-form-item label="分销启用">
          <div>
            <el-radio v-model="form.distribution_open" :value="1" border>启用</el-radio>
            <el-radio v-model="form.distribution_open" :value="0" border>停用</el-radio>
          </div>
          <p style="width: 100%;"></p>
          <small class="text-gray-400">关闭分销功能后不能再产生新的分销佣金，商城端的分销入口会关闭</small>
        </el-form-item>

        <el-form-item label="分销海报图">
          <el-upload v-model:file-list="fileList" name="img" :action="UploadAgentAction" 
          :headers="{ token }" method="post" multiple
          :data="form.spread_banners"
          list-type="picture-card" :on-preview="handlePictureCardPreview" :on-remove="handleRemove">
            <el-icon>
              <Plus />
            </el-icon>
          </el-upload>
          <el-dialog v-model="dialogVisible">
            <img w-full :src="dialogImageUrl" alt="Preview Image" />
          </el-dialog>
        </el-form-item>

      </el-form>
    </div>

    <!-- 返佣设置 -->
    <div>
      <h1 class="h-[45px] bg-gray-400 p-4 flex items-center text-white mb-3">返佣设置</h1>
      <el-form :model="form" ref="formRef" label-width="180px" :inline="false">

        <el-form-item label="一级返佣比例">
          <el-input v-model="form.store_first_rebate" style="width: 30%;">
            <template #append>%</template>
          </el-input>
          <p style="width:100%"></p>
          <small class="text-gray-400">订单成功后给上级返佣的金额的比例0-100,例5=返订单金额的5%</small>
        </el-form-item>

        <el-form-item label="二级返佣比例">
          <el-input v-model="form.store_second_rebate" style="width: 30%;">
            <template #append>%</template>
          </el-input>
          <p style="width:100%"></p>
          <small class="text-gray-400">订单成功后给上级返佣的金额的比例0-100,例5=返订单金额的5%</small>
        </el-form-item>

        <el-form-item label="自购返佣">
          <el-radio v-model="form.is_self_brokerage" :value="1" border>是</el-radio>
          <el-radio v-model="form.is_self_brokerage" :value="0" border>否</el-radio>
          <p style="width:100%"></p>
          <small class="text-gray-400">是否开启自购返佣（开启：分销员自己购买商品，享受一级返佣。关闭：分销员自己购买的商品没有不享受返佣</small>
        </el-form-item>

      </el-form>
    </div>

    <!-- 结算设置 -->
    <div>
      <h1 class="h-[45px] bg-gray-400 p-4 flex items-center text-white mb-3">结算设置</h1>
      <el-form :model="form" ref="formRef" label-width="180px" :inline="false">

        <el-form-item label="结算时间">
          <el-input v-model="form.settlement_days" style="width: 30%;">
            <template #prepend>订单完成后</template>
            <template #append>天</template>
          </el-input>
          <p style="width:100%"></p>
          <small class="text-gray-400">订单成功后给上级返佣的金额的比例0-100,例5=返订单金额的5%</small>
        </el-form-item>

        <el-form-item label="佣金到账方式">
          <div>
            <el-radio v-model="form.brokerage_method" value="hand" border>手动转账</el-radio>
            <el-radio v-model="form.brokerage_method" value="wx" border>微信自动到账</el-radio>
          </div>
          <p style="width: 100%;"></p>
          <small class="text-gray-400">佣金到账方式支持线下转账和微信零钱自动转账，手动转账更安全，自动转账更方便</small>
        </el-form-item>

      </el-form>
    </div>
    
    <div class="flex justify-center">
      <el-button  type="primary"  @click="submit">保存</el-button>
    </div>

  
  </el-card>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { getAgenSettingtList, UploadAgentAction } from '@/api/distribution.js'
import { getToken } from '@/composables/auto'

const token = getToken()

const form = reactive({
  distribution_open: 1,
  store_first_rebate: '',
  store_second_rebate: '',
  spread_banners: [],
  is_self_brokerage: 1,
  settlement_days: 7,
  brokerage_method: 'hand'
})


const fileList = ref([
  {
    // name: 'food.jpeg',
    url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100',
  },
  {
    // name: 'food.jpeg',
    url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100',
  },
])

const dialogImageUrl = ref('')
const dialogVisible = ref(false)

const handleRemove = (uploadFile, uploadFiles) => {
  // console.log(uploadFile, uploadFiles)
}
const handlePictureCardPreview = (uploadFile) => {
  console.log(uploadFile[0]);
  dialogImageUrl.value = uploadFile.url
  dialogVisible.value = true
}

getAgenSettingtList().then(res => {
    form.distribution_open = res.distribution_open,
    form.store_first_rebate = res.store_first_rebate,
    form.store_second_rebate = res.store_second_rebate,
    form.is_self_brokerage = res.is_self_brokerage,
    form.settlement_days = res.settlement_days,
    form.brokerage_method = res.brokerage_method
    form.spread_banners = res.spread_banners
})

const submit=()=>{

}

</script>
<style></style>