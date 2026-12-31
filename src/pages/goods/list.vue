<template>
    <div>
        <el-tabs v-model="selectForm.tab" class="demo-tabs" @tab-change="getData">
            <el-tab-pane :label="item.name" :name="item.key" v-for="(item, index) in tabBars" :key="index"></el-tab-pane>
        </el-tabs>

        <el-card shadow="never">
            <template #header>
                <el-form :model="selectForm" ref="selectFormRef" :inline="true" @submit.prevent="getData">
                    <el-row :gutter="20" class="items-center">
                        <el-col  :lg="6" :md="8" :offset="0">
                            <el-form-item label="商品名称">
                                <el-input v-model="selectForm.title" placeholder="商品名称" clearable></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col  :lg="6" :md="8" :offset="0" class="flex items-center" v-if="selectFormShow">
                            <el-form-item label="商品分类" class="text-black">
                                <el-select v-model="selectForm.category_id" placeholder="请选择商品分类" clearable filterable>
                                    <el-option v-for="item in Category_List" :key="item.id" :label="item.name"
                                        :value="item.id">
                                    </el-option>
                                </el-select>

                            </el-form-item>
                        </el-col>

                        <el-col :lg="6" :md="8" :offset="0">
                            <div class="flex justify-end h-[50px]">
                                <el-button type="primary" @click="getData">搜索</el-button>
                                <el-button @click="resetForm">重置</el-button>
                                <el-button @click="openSelectForm" text  type="primary">
                                {{ !selectFormShow? '展开' : '收缩' }}
                                <el-icon>
                                    <ArrowUp v-if="!selectFormShow"/>
                                    <ArrowDown v-else/>
                                </el-icon>
                                </el-button>
                            </div>
                        </el-col>
                    </el-row>
                </el-form>

                <!-- 刷新和新增 -->
                <ListHeader 
                v-if="selectForm.tab=='delete'"
                @refresh="getData"
                @unDelete="handleDeleteMuitiSelection('unDelete')" 
                :layout="['unDelete','refresh']"   
                :disabled=" muitiSelecttionId.length==0? true : false"/>

                <ListHeader  v-else
                @create="handleCreateOpen" 
                @refresh="getData"
                @delete="handleDeleteMuitiSelection"
                @up="handleDeleteMuitiSelection('up')"
                @down="handleDeleteMuitiSelection('down')" 
                :layout="['create','delete','up','down','refresh']"  
                :disabled=" muitiSelecttionId.length==0? true : false"/>

            </template>

            <el-table :data="tableData" stripe style="width: 100%"   height="420" v-loading="loading" ref="multipleTableRef"
            @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="50" />
                <el-table-column prop="content" label="商品"  width="350">
                    <template #default="{ row }">
                        <div class="flex items-center">
                            <div>
                                <el-image :src="row.cover" fit="fill" :lazy="true"
                                    style="width:64px;height: 64px;"></el-image>
                            </div>
                            <div class="ml-3">
                                <h6 class="text-black font-bold">{{ row.title }}</h6>
                                <p>
                                    <small class="text-rose-500">￥{{ row.min_price }}</small>
                                    <el-divider direction="vertical"></el-divider>
                                    <small class="text-gray-400">￥{{ row.min_oprice }}</small>
                                </p>
                                <p class="text-gray-400"><small>分类 : {{ row.category ? row.category.name : '未分类' }}</small>
                                </p>
                                <small class="text-gray-400">创建时间 : {{ row.create_time }}</small>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="实际销量" prop="sale_count" align="center" />
                <el-table-column label="商品状态" align="center" width="150">
                    <template #default="{ row }">
                        <el-tag :type="row.status ? 'success' : 'danger'" size="small">
                            {{ row.status ? '上架' : '仓库' }}</el-tag>

                    </template>
                </el-table-column>

                <el-table-column label="审核状态" align="center" v-if="selectForm.tab != 'delete'" width="200">
                    <template #default="{ row }">
                        <div v-if="row.ischeck == 0">
                            <div><el-button type="success" size="small" @click="" plain>审核通过</el-button></div>
                            <el-button class="mt-2" type="danger" size="small" @click="" plain>审核拒绝</el-button>
                        </div>
                        <span v-else>{{ row.ischeck == 1 ? '通过' : '拒绝' }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="总库存" prop="stock" align="center" width="120" />
                <el-table-column label="操作" align="center" width="200" fixed="right">
                    <template #default="{ row }">
                      
                        <div v-if="selectForm.tab != 'delete'">
                            <el-button class="px-0" type="primary" size="small" text
                                @click="handleUpdateOpen(row)">修改</el-button>
                            <el-button class="px-0" type="primary" size="small" text
                                @click="handleUpdateOpen(row)">商品规格</el-button>
                            <el-button class="px-0" :type="row.goods_banner.length==0? 'danger':'primary'" size="small" 
                            text @click="handleSetGoodsIamge(row)" :loading="row.bannersLoading"
                              >设置轮播图</el-button>
                            <el-button class="px-0" :type="row.content? 'danger':'primary'" size="small" text
                                @click="handleUpdateOpen(row)">商品详情</el-button>
                            <el-popconfirm title="是否删除该商品？" confirm-button-text="确认" cancel-button-text="取消"
                                @confirm="handleDelete(row.id)">
                                <template #reference>
                                    <el-button type="primary" size="small" text>删除</el-button>
                                </template>
                            </el-popconfirm>
                        </div>
                        <span v-else class="text-gray-400">暂无操作</span>
                    </template>
                </el-table-column>
            </el-table>

            <el-pagination background layout="prev, pager, next" :total="total" class="flex 
        justify-center items-center mt-3" :current-page="currenPage" :page-size="limit" @current-change="getData" />

            <FormDrawer :title="DrawerTitle" @submit="UpdataAndCreateActive" ref="FormDrawerRefs">
                <el-form :model="form" ref="formRef" :rules="rules" label-width="80px">
                  
                    <el-form-item label="封面" prop="cover">
                        <ChooseImage v-model="form.cover" />
                    </el-form-item>

                    <el-form-item label="商品名称" prop="desc">
                        <el-input v-model="form.title" style="width: 50%;"></el-input>
                    </el-form-item>

                    <el-form-item label="商品分类" >
                        <el-select v-model="form.category_id"  placeholder="选择所属角色" style="width: 50%;">
                            <el-option v-for="item in Category_List" :key="item.id" :label="item.name" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>

                    <el-form-item label="商品描述" prop="desc">
                        <el-input v-model="form.desc" type="textarea" style="width: 70%;"></el-input>
                    </el-form-item>

                    <el-form-item label="商品单位" prop="unit">
                        <el-input v-model="form.unit" style="width: 50%;"></el-input>
                    </el-form-item>
                  
                    <el-form-item label="总库存" prop="stock">
                        <el-input v-model="form.stock" style="width: 50%;">
                        <template #append>件</template>
                        </el-input>
                    </el-form-item>
                   
                    <el-form-item label="库存预警" prop="min_stock">
                        <el-input v-model="form.min_stock" style="width: 50%;" >
                        <template #append>件</template>
                        </el-input>
                    </el-form-item>

                    <el-form-item label="最低销售价" prop="min_price">
                        <el-input v-model="form.min_price" style="width: 50%;">
                        <template #append>元</template>
                        </el-input>
                    </el-form-item>

                    <el-form-item label="最低原价" prop="min_oprice">
                        <el-input v-model="form.min_oprice" style="width: 50%;">
                        <template #append>元</template>
                        </el-input>
                    </el-form-item>

                    <el-form-item label="库存显示" prop="stock_display">
                      <el-radio  :label="1" v-model="form.stock_display" >是</el-radio>
                      <el-radio  :label="0" v-model="form.stock_display">否</el-radio>
                    </el-form-item>

                    <el-form-item label="是否上架" prop="status">
                      <el-radio  :label="0" v-model="form.status">放入仓库</el-radio>
                      <el-radio  :label="1" v-model="form.status">立即上架</el-radio>
                    </el-form-item>
                </el-form>
            </FormDrawer>
            <banners ref="setBannerRef" @submit="handleSetImage" ></banners>
            
        </el-card>
    </div>
</template>
<script setup>
import { ref } from 'vue'
import banners from '@/pages/goods/banners.vue'
import {toast} from '@/composables/util.js'

import {
    getGoodsList,
    updateGoodsStatus,
    updateGoods,
    createGoods,
    deleteGoods,
    GoodsChangeStatus,
    unDeleteGoods,
    setGoodsImage
} from '@/api/goods'

import {
    getCategoryList,
} from '@/api/category'

import ListHeader from '@/components/ListHeader.vue'
import FormDrawer from '@/components/FromDrawer.vue'
import ChooseImage from '@/components/ChooseImage.vue'
import { useInitTable, useInitForm } from '@/composables/useCommon.js'


//列表，分页，搜索,删除，修改状态
const {
    selectFormRef,
    selectForm,
    resetForm,
    tableData,
    loading,
    currenPage,
    total,
    limit,
    getData,
    handleDelete,
    muitiSelecttionId,
    handleDeleteMuitiSelection,
    handleSelectionChange,
    handleStatusChange
} = useInitTable({
    selectForm: {
        title: '',
        tab: 'all',
        category_id: null,
        limit: 10
    },
    getList: getGoodsList,
    onGetListSuccess: (res) => {
        tableData.value = res.list.map(o => {
            o.bannersLoading = false //自定义按钮loading值
            return o
        })
        total.value = res.totalCount
        loading.value = false
    },
    delete:deleteGoods,
    up:GoodsChangeStatus,
    down:GoodsChangeStatus,
    unDelete:unDeleteGoods,
    updateStatus: updateGoodsStatus
})

//修改，新增
const {
    FormDrawerRefs,
    formRef,
    form,
    rules,
    DrawerTitle,
    handleUpdateOpen,
    handleCreateOpen,
    UpdataAndCreateActive,
} = useInitForm({
    form: {
        title: '',  //商品名称
        category_id: null,//商品分类
        cover: '',  //商品封面
        desc:null,  //商品描述
        unit: '件', //商品单位
        stock: 200,  //总库存
        min_stock: 10,//库存预警
        status: 1, //是否上架 0仓库1上架
        stock_display: 1, //库存显示 0隐藏1禁用
        min_price: 1, //最低销售价
        min_oprice: 100  //最低原价
    },
    getData,
    update: updateGoods,
    create: createGoods
})

const tabBars = ref([
    {
        key: 'all',
        name: '全部'
    },
    {
        key: 'checking',
        name: '审核中'
    },
    {
        key: 'saling',
        name: '出售中'
    },
    {
        key: 'off',
        name: '已下架'
    },
    {
        key: 'min_stock',
        name: '库存预警'
    },
    {
        key: 'delete',
        name: '回收站'
    },

])


const selectFormShow=ref(false)
const Category_List = ref([])
getCategoryList().then(res => {
    Category_List.value = res
    console.log(res);
})

const openSelectForm=()=>{
    selectFormShow.value=!selectFormShow.value
}

const setBannerRef=ref(null)
const handleSetGoodsIamge=(row)=>{
    row.bannersLoading=true
    setBannerRef.value.open(row).finally(()=>{
        row.bannersLoading=false
    })
}


const handleSetImage=(goodsId,banners)=>{
    setBannerRef.value.openShowLoading()
    setGoodsImage(goodsId,banners).then(res=>{
      toast('设置成功 ！')
      getData(currenPage.value)
    }).finally(()=>{
        setBannerRef.value.openHideLoading()
        setBannerRef.value.close()
    })
}


</script>
<style scoped></style>

