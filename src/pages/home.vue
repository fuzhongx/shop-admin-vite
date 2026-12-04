<template>
    <div class="login-wrap">
        <el-row class="h-[100vh]">
            <el-col :lg="16" :md="12" class="login-left">
                <!-- 左侧橙红区域 -->
                <div class="left-content">
                    <div class="mb-15 flex  items-center">
                        <span class="logo-icon mr-2">📦</span>
                        <span class="logo-text font-bold">优品商城</span>
                    </div>
                    <h1>品质好物<br>一站购齐</h1>
                    <p class="text-sm text-gray-300">登录账号，畅享专属折扣、会员积分与极速配送。每天精选上万款好物，等你来挑。</p>
                    <div class="benefit-list">
                        <div class="benefit-item text-sm mb-5">
                            <span class="b-icon mr-2">🚚</span>
                            <span class="text-sm">全国多地次日达，满额免运费</span>
                        </div>
                        <div class="benefit-item mb-5">
                            <span class="mr-2">🎁</span>
                            <span>新人礼包 + 会员专享价</span>
                        </div>
                        <div class="benefit-item mb-5">
                            <span class="b-icon mr-2">🔒</span>
                            <span>账号安全加密，购物更放心</span>
                        </div>
                    </div>
                </div>
                <div class="circle circle1"></div>
                <div class="circle circle2"></div>
            </el-col>

            <el-col :lg="8" :md="12" class="login-right">
                <!-- 右侧表单 -->
                <div class="form-card">
                    <h2>欢迎登录</h2>
                    <p class="sub">登录后即可开始您的购物之旅</p>

                    <div class="tab-wrap">
                        <span class="tab" :class="{ active: currentTab === 'account' }"
                            @click="currentTab = 'account'">账号登录</span>
                        <span class="tab" :class="{ active: currentTab === 'sms' }" @click="currentTab = 'sms'">验证码登录</span>
                    </div>


                    <el-form ref="suFormReF" :model="From" :rules="rules">
                        <el-form-item prop="username" v-if="currentTab === 'account'">
                            <div style="width: 100%;">
                                <div>手机号 / 邮箱</div>
                                <div class="input-box">
                                    <el-input v-model="From.username" class="h-10" placeholder="请输入手机号 / 邮箱">
                                        <template #prefix>
                                            👤
                                        </template>
                                    </el-input>
                                </div>
                            </div>
                        </el-form-item>
                        <el-form-item v-if="currentTab === 'account'" prop="password">
                            <div style="width: 100%;">
                                <div>密码</div>
                                <div class="input-box">
                                    <el-input v-model="From.password" :type="showPwd ? 'text' : 'password'" class="h-10"
                                        placeholder="请输入密码">
                                        <template #prefix>
                                            🔒
                                        </template>
                                    </el-input>
                                    <span class="pwd-eye" @click="showPwd = !showPwd">
                                        {{ showPwd ? '👁️' : '🙈' }}
                                    </span>
                                </div>
                            </div>
                        </el-form-item>

                        <!-- 验证码登录 -->
                        <el-form-item prop="username" v-if="currentTab === 'sms'">
                            <div style="width: 100%;">
                                <div class="form-item">
                                    <div>手机号</div>
                                    <div class="input-box">
                                        <el-input v-model="mobile"  class="h-10" placeholder="请输入手机号">
                                            <template #prefix>
                                                📱
                                        </template></el-input>
                                    </div>
                                </div>
                            </div>
                        </el-form-item>
                        <el-form-item prop="username" v-if="currentTab === 'sms'">
                            <div style="width: 100%;">
                                <div>短信验证码</div>
                                <div class="code-row">
                                    <div class="input-box code-input">
                                        <el-input v-model="smsCode" type="text" class="h-10" placeholder="请输入6位验证码" maxlength="6">
                                        <template #prefix>
                                            🔢
                                        </template>
                                        </el-input>
                                    </div>
                                    <el-button class="get-code-btn" :disabled="count > 0" @click="sendCode">
                                        {{ count > 0 ? `${count}s` : '获取验证码' }}
                                    </el-button>
                                </div>
                            </div>

                        </el-form-item>
                    </el-form>

                    <div class="row-opt">
                        <el-checkbox class="remember" v-model="checkedRemember" label=""
                         :indeterminate="false" @change="handleChangeUsername">记住我</el-checkbox>
                        <span class="help">帮助中心</span>
                    </div>

                    <el-button class="login-btn" @click="submitForm()" :loading='loading'>登录</el-button>

                    <div class="other-title">其他登录方式</div>
                    <div class="third-icons">
                        <span class="icon">💬</span>
                        <span class="icon">🅰️</span>
                        <span class="icon">🐧</span>
                    </div>
                    <div class="reg-tip">还没有账号？<span class="reg">立即注册</span></div>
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
import { useCookies } from "@vueuse/integrations/useCookies";
const cookie = useCookies()


const currentTab = ref('account')
const showPwd = ref(false)
const mobile = ref('')
const smsCode = ref('')
const checkedRemember = ref(false)
const count = ref(0)

function sendCode() {
    count.value = 60
    const timer = setInterval(() => {
        count.value--
        if (count.value <= 0) clearInterval(timer)
    }, 1000)
}

const suFormReF = ref(null);
const loading = ref(false)
const router = useRouter();
const store = useStore()

const From = reactive({
    username: '',
    password: "",
});

console.log(store);

const rules = {
    username: [{ required: true, message: "请输入账号", trigger: "blur" }],
    password: [
        { required: true, message: "请输入密码", trigger: "blur" },
        // { min: 6, max: 18, message: "请输入6-18位数密码", trigger: "blur" },
    ],
};

const submitForm = async () => {
    await suFormReF.value.validate((valid) => {

        if (!valid) return;

        loading.value = true

        store.dispatch('login', From).then(() => {
            toast("登录成功", 'success', 1000);
            router.push("/");
        }).finally(() => {
            loading.value = false//请求结束之后
        })

    })
};


const handleChangeUsername=(e)=>{
    if(e&&From.username!=''&&From.password!=''){
        console.log('已选中');
        store.dispatch('userPassword', From)
    }
    console.log(e);
}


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
:deep(.el-input__wrapper){
    @apply bg-gray-200;
}
.login-left {
    background: linear-gradient(135deg, #ff7a45 0%, #ff5a3c 45%, #d63a2b 100%);
}

.left-content {
    display: flex;
    color: white;
    height: 100%;
    margin-left: 5%;
    flex-direction: column;
    justify-content: center;
}

.left-content .logo-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    backdrop-filter: blur(6px);
}

.left-content .login-text {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 1px;
}

.left-content h1 {
    font-size: 40px;
    font-weight: 900;
    line-height: 1.3;
    margin-bottom: 20px;
}

.left-content p {
    font-size: 16px;
    line-height: 1.8;
    opacity: 0.85;
    margin-bottom: 40px;
}

/* 右侧表单 */
.login-right {
    width: 460px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
}

.form-card {
    width: 100%;
    max-width: 340px;
}

h2 {
    font-size: 26px;
    color: #222;
    margin: 0 0 6px;
}

.sub {
    font-size: 13px;
    color: #777;
    margin-bottom: 24px;
}

.tab-wrap {
    display: flex;
    gap: 24px;
    margin-bottom: 20px;
    border-bottom: 1px solid #eee;
}

.tab {
    font-size: 14px;
    color: #666;
    padding-bottom: 8px;
    cursor: pointer;
    position: relative;
}

.tab.active {
    color: #ff6230;
    font-weight: bold;
}

.tab.active::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    height: 2px;
    background: #ff6230;
}

.form-item label {
    display: block;
    font-size: 13px;
    color: #444;
    margin-bottom: 6px;
}

.input-box {
    position: relative;
}

.input-box input {
    width: 100%;
    height: 42px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    background: #f7f8fa;
    font-size: 14px;
    outline: none;
    box-sizing: border-box;
    padding-left: 36px;
    padding-right: 36px;
    caret-color: #222;
}

.input-icon {
    position: absolute;
    left: 12px;
    transform: translateY(-50%);
    color: #999;
}

/* 密码眼睛图标 */
.pwd-eye {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 16px;
    color: #999;
    cursor: pointer;
    user-select: none;
}

.code-row {
    display: flex;
    gap: 10px;
}

.code-input {
    flex: 1;
}

.get-code-btn {
    width: 110px;
    height: 40px;
    border: 1px solid #ff7043;
    color: #ff6230;
    background: #fff;
    border-radius: 8px;
    cursor: pointer;
}

.get-code-btn:disabled {
    color: #aaa;
    border-color: #ddd;
    cursor: not-allowed;
}

.row-opt {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    margin: 10px 0 20px;
}

.remember {
    display: flex;
    align-items: center;
    gap: 5px;
    color: #555;
    cursor: pointer;
}

.help {
    color: #ff4444;
    cursor: pointer;
}

.login-btn {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(90deg, #ff7845, #ff4828);
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
}

.other-title {
    text-align: center;
    margin-top: 26px;
    font-size: 13px;
    color: #999;
    position: relative;
}

.third-icons {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 14px;
}

.icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
}

.reg-tip {
    text-align: center;
    margin-top: 22px;
    font-size: 13px;
    color: #555;
}

.reg {
    color: #ff4444;
    cursor: pointer;
}
</style>
  