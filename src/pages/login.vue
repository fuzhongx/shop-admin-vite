<template>
  <div class="login-page">
      <el-row :gutter="20"  class="login-card">
        <el-col  :lg="12" :md="12"  :offset="0" class=" !p-0">
         <!-- 左侧区域 -->
          <div class="login-left">
            <div class="left-content">
              <h1 class="company-name">公司名称</h1>
              <h2 class="system-name">厚和商城后台管理系统</h2>
              <p class="slogan">商通四海 • 匠心甄选 • 悦享好物</p>
            </div>
            <el-button class="logo-btn">LOGO</el-button>
          </div>
        </el-col>

        <el-col  :lg="12" :md="12"  :offset="0" class=" !p-0 ">
      <!-- 右侧登录表单 -->
      <div class="login-right">
        <div class="form-wrap">
          <h3 class="greet">您好！</h3>
          <p class="sub-title">欢迎登录厚和商城后台管理系统</p>
          <el-form ref="loginFormRef" :model="Form" :rules="rules" class="login-form">
            <el-form-item>
              <el-input
                v-model="Form.username"
                placeholder="请输入用户名/手机号"
                prefix-icon="User"
              />
            </el-form-item>
            <el-form-item>
              <el-input
                v-model="Form.password"
                type="password"
                placeholder="请输入密码"
                prefix-icon="Lock"
                show-password
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" class="login-btn" @click="submitForm" :loading="loading">登录</el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
        </el-col>
      </el-row>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { useStore } from "vuex";
import { toast } from '@/composables/util'

const Form = reactive({
  username: "admin",
  password: "admin",
});

const rules = {
  username: [{ required: true, message: "请输入账号", trigger: "blur" }],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    // { min: 6, max: 18, message: "请输入6-18位数密码", trigger: "blur" },
  ],
};


const loginFormRef = ref(null);
const loading = ref(false)
const router = useRouter();
const store = useStore()

const submitForm = async () => {
  await loginFormRef.value.validate((valid) => {

    if (!valid) return;

    loading.value = true

    store.dispatch('login', Form).then(() => {
      toast("登录成功", 'success', 1000);
      router.push("/");
    }).finally(() => {
      loading.value = false//请求结束之后
    })

  })
};

//键盘回车登录
const onKeyup = (e) => {
  if (e.key == 'Enter') submitForm()
}

onMounted(() => {
  //监听键盘事件
  document.addEventListener('keyup', onKeyup)
})

//页面卸载之后移除监听
onBeforeUnmount(() => {
  document.removeEventListener('keyup', onKeyup)
})

</script>

<style scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('@/assets/imgs/background.jpeg');
  background-size: 100% 100%;
  background-size: cover;
}
.login-card {
  width: 1020px;
  height: 620px;
  display: flex;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
}
.login-left {
  height: 100%;
  background: linear-gradient(135deg, rgba(20, 70, 140, 0.75), rgba(10, 40, 90, 0.75));
  color: #fff;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.company-name {
  font-size: 42px;
  font-weight: 500;
  margin: 0 0 12px;
}
.system-name {
  font-size: 42px;
  font-weight: 600;
  margin: 0 0 16px;
}
.slogan {
  color: #c8e2ff;
  font-size: 14px;
}
.logo-btn {
  width: 130px;
  background: rgba(100, 180, 255, 0.45);
  border: none;
  color: #fff;
}
.login-right {
  height: 100%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 60px;
}
.form-wrap {
  width: 100%;
  max-width: 360px;
}
.greet {
  font-size: 32px;
  font-weight: 500;
  letter-spacing: 0.5rem;
  color: #222;
  margin: 0 0 8px;
}
.sub-title {
  color: #999;
  margin-bottom: 32px;
  letter-spacing: 0.2rem;
}
.login-form {
  width: 100%;
}
.login-form :deep(.el-form-item) {
  margin-bottom: 20px;
}
.login-btn {
  width: 100%;
  height: 42px;
}
</style>
