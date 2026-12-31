<template>
    <div class="f-menu" :style="{ width: $store.state.asideWidth }">
        <el-menu :default-active="defaultActive" @select="SelectMenu"
         class="border-0" 
         unique-opened
         router 
         :collapse-transition="false"
         :collapse="isCollapse">

            <template v-for="(item, index) in AsideMenus" :key="index">

                <el-sub-menu :index='item.name' v-if="item.child && item.child.length > 0">
                    <template #title>
                        <el-icon>
                            <component :is="item.icon"></component>
                        </el-icon>
                        <span>{{ item.name }}</span>
                    </template>
                    <el-menu-item :index=item2.frontpath v-for="(item2, index2) in item.child" :key="index2">
                        <el-icon>
                            <component :is="item2.icon"></component>
                        </el-icon>
                        <span>{{ item2.name }}</span>
                    </el-menu-item>
                </el-sub-menu>

                <el-menu-item :index='item.name' v-else>
                    <el-icon>
                        <component :is="item.icon"></component>
                    </el-icon>
                    <span>{{ item.name }}</span>
                </el-menu-item>
            </template>
        </el-menu>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import {useStore} from 'vuex'
import { useRoute ,onBeforeRouteUpdate} from 'vue-router';

const route=useRoute()
const store=useStore()


//监听激活菜单
const SelectMenu=(e)=>{}

// 默认选中
const defaultActive=ref(route.path)

//监听路由变化，点击tag时候aside跟随变化
onBeforeRouteUpdate((to,from)=>{
    defaultActive.value=to.path
})
// ref(route.path)

// 是否折叠
const isCollapse = computed(() =>!(store.state.asideWidth == "250px"))


let AsideMenus =computed(()=>store.state.menus)




</script>

<style scoped>
@media (max-width:768px) {
  
}
.f-menu {
    position: fixed;
    transition: all .2s;
    top: 64px;
    left: 0;
    bottom: 0;
    overflow-y: auto;
    overflow-x: hidden;
    @apply  bg-white;
}

/* 滚动轴宽度为0 */
.f-menu::-webkit-scrollbar{
width: 0px;
}
</style>