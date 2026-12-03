<template>
<el-row>
    <el-col :span="13" :offset="0" class="login-left">
        <div class="left-content">
          <div class="logo-row">
            <span class="logo-icon">📦</span>
            <span class="logo-text">优品商城</span>
          </div>
          <h1>品质好物<br>一站购齐</h1>
          <p class="desc">登录账号，畅享专属折扣、会员积分与极速配送。每天精选上万款好物，等你来挑。</p>
          <div class="benefit-list">
            <div class="benefit-item">
              <span class="b-icon">🚚</span>
              <span>全国多地次日达，满额免运费</span>
            </div>
            <div class="benefit-item">
              <span class="b-icon">🎁</span>
              <span>新人礼包 + 会员专享价</span>
            </div>
            <div class="benefit-item">
              <span class="b-icon">🔒</span>
              <span>账号安全加密，购物更放心</span>
            </div>
          </div>
        </div>
        <div class="circle circle1"></div>
        <div class="circle circle2"></div>
    </el-col>


    <el-col :span="11" :offset="0"></el-col>
</el-row>

</template>

<style setup>
*{
    padding: 0;
    margin: 0;
}
.login-left{
    flex: 1;
    height: 100vh;
    position: relative;
    color: #fff;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #ff8243, #e83824);
}

.circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
  }
  
  .circle1 {
    width: 360px;
    height: 360px;
    top: -80px;
    right: -120px;
  }
  
  .circle2 {
    width: 220px;
    height: 220px;
    bottom: -70px;
    left: -80px;
  }
  
  .left-content {
    width: 70%;
    max-width: 460px;
    z-index: 2;
  }
  
  .logo-row {
    display: flex;
    align-items: center;
    gap: 12px;
    position: relative;
    z-index: 1;
    margin-bottom: 56px;
  }
  
  .logo-icon {
    font-size: 22px;
  }

    
  .logo-text {
    font-weight: bold;
    font-size: 17px;
  }
  
  h1 {
    font-size: 38px;
    line-height: 1.3;
    margin: 0 0 16px;
  }

  
  .desc {
    font-size: 14px;
    opacity: 0.92;
    line-height: 1.6;
    margin-bottom: 32px;
  }
  
  .benefit-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  .benefit-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
  }
  
  .b-icon {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
  }

</style>