<template>
    <div class="flex items-center justify-between">
        <div>
            <el-button type="primary" size="small" @click="$emit('create')" v-if="layout.includes('create')">新增</el-button>

            <el-popconfirm title="是否批量删除已选中项目？" confirm-button-text="确认" cancel-button-text="取消" 
            @confirm="$emit('delete')"
                width="200" v-if="layout.includes('delete')">
                <template #reference>
                    <el-button type="danger" size="small" :disabled="disabled">批量删除</el-button>
                </template>
            </el-popconfirm>

            <el-popconfirm title="是否批量上架选中商品？" confirm-button-text="确认" cancel-button-text="取消" 
            @confirm="$emit('up')"
                width="200" v-if="layout.includes('up')">
                <template #reference>
                    <el-button  size="small" :disabled="disabled">上架</el-button>
                </template>
            </el-popconfirm>

            <el-popconfirm title="是否批量上架选中商品？" confirm-button-text="确认" cancel-button-text="取消" 
            @confirm="$emit('down')"
                width="200" v-if="layout.includes('down')">
                <template #reference>
                    <el-button  size="small" :disabled="disabled">下架</el-button>
                </template>
            </el-popconfirm>

            <el-popconfirm title="是否批量恢复已删除商品？" confirm-button-text="确认" cancel-button-text="取消" 
            @confirm="$emit('unDelete')"
                width="200" v-if="layout.includes('unDelete')">
                <template #reference>
                    <el-button type="primary" size="small"  :disabled="disabled">批量恢复</el-button>
                </template>
            </el-popconfirm>
        </div>

        <div class="f-refresh">
            <el-tooltip
                class="box-item"
                effect="dark"
                content="刷新数据"
                placement="top"
            >
            <el-icon  v-if="layout.includes('refresh')" :size="15" color="gray" @click="$emit('refresh')" class="mr-3">
                <Refresh />
            </el-icon>
            </el-tooltip>

            <el-tooltip
                class="box-item"
                effect="dark"
                content="导出数据"
                placement="top"
            >
            <el-icon  v-if="layout.includes('download')"  :size="15" color="gray" @click="$emit('download')">
                <Download />
            </el-icon>
            </el-tooltip>
        </div>

    </div>
</template>
<script setup>
import {computed} from 'vue'
const props = defineProps({
    disabled:{
        type:Boolean,
        default:false
    },
    layout:{
        type:Array,
        default: ['create', 'refresh']
    } 
})

const emit=defineEmits(['create', 'refresh', 'delete','download','up','down','unDelete','update:disabled'])

</script>

<style scoped>
.f-refresh {
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: flex-end;
}
</style>