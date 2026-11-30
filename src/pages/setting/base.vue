<template>
    <div>
        <el-card shadow="never" :body-style="{ padding: '20px' }">
            <el-tabs class="demo-tabs" v-model="changeLayout">
                <el-tab-pane :label="item.name" :name="item.key" v-for="(item, index) in tabBars" :key="index"
                    @click="() => changeLayout = item.key"></el-tab-pane>
            </el-tabs>

            <el-form :model="form" ref="formRef" label-width="150px">
                <!-- 注册与访问 -->
                <template v-if="changeLayout == 1">
                    <el-form-item label="是否允许注册会员">
                        <el-radio-group v-model="form.open_reg">
                            <el-radio  :value="1">开启</el-radio>
                            <el-radio  :value="0">关闭</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="注册类型">
                        <el-radio-group v-model="form.reg_method">
                            <el-radio  value="username">普通注册</el-radio>
                            <el-radio  value="phone">手机注册</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="密码最小长度">
                        <el-input v-model="form.password_min" style="width: 30%;"></el-input>
                    </el-form-item>
                    <el-form-item label="强制密码复杂度">
                        <el-checkbox-group v-model="form.password_encrypt">
                            <el-checkbox v-for="item in options" :key="item.value" 
                                :value="item.value">{{ item.name }}</el-checkbox>
                        </el-checkbox-group>
                    </el-form-item>
                </template>
                <!-- 上传设置 -->
                <template v-if="changeLayout == 2">
                    <el-form-item label="默认上传方式" label-width="230px">
                        <el-radio v-model="form.upload_method"  value="oss">阿里oss</el-radio>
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
                </template>
                <!-- Api安全 -->
                <template v-if="changeLayout == 3">
                    <el-form-item label="是否开启Api安全">
                        <el-radio-group v-model="form.api_safe">
                            <el-radio :value=1>是</el-radio>
                            <el-radio :value=0>否</el-radio>
                        </el-radio-group>
                        <span class="ml-2 text-gray-500 text-xs">Api安全功能开启之后，调用前端api需要传输前面串</span>
                    </el-form-item>
                    <el-form-item label="秘钥">
                        <el-input v-model="form.api_secret" style="width: 40%;"></el-input>
                        <p class=" text-gray-400 text-xs">秘钥设置关系系统中api调用传输签名串的编码规则，以及会员解析，请慎重设置，注意设置之后对应会员要求重新登录获取token</p>
                    </el-form-item>
                </template>
                <el-form-item>
                    <el-button type="primary" @click="submit" v-loading="loading">保存</el-button>
                </el-form-item>
            </el-form>
        </el-card>

    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { getSysConfig, updateSysConfig } from '@/api/sysConfig'

const formRef = ref(null)
const changeLayout = ref(1)

let tabBars = [
    {
        key: 1,
        name: '注册与访问'
    },
    {
        key: 2,
        name: '上传设置'
    },
    {
        key: 3,
        name: 'Api安全'
    },
]

//强制密码复杂度
let options = [{
    name: '数字',
    value:'0'
},
{
    name: '小写字母',
    value:'1'
},
{
    name: '大写字母',
    value: '2'
},
{
    name: '符号',
    value:''
}]

const form = reactive({})
const loading = ref(false)

getSysConfig().then(res => {
    // 如果是 reactive，需要重新赋值所有属性
    Object.keys(form).forEach(key => delete form[key]);
    Object.assign(form, res);
    form.password_encrypt=!Array.isArray(form.password_encrypt)? funs(form.password_encrypt):form.password_encrypt
})

//强制密码复杂度格式转换
function funs(v){
  if(v){
    let r=[]
    r=v.split(',')
    return r
  }
}


const submit = () => {
    updateSysConfig(form).then(res => {
    }).finally(() => {
    })
}
</script>