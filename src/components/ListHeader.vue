<template>
    <div class="flex items-center justify-between">
        <div>
            <el-button type="primary" size="small" @click="$emit('create')" v-if="layout.includes('create')">新增</el-button>

            <el-popconfirm title="是否批量删除已选中项目？" confirm-button-text="确认" cancel-button-text="取消" @confirm="$emit('delete')"
                width="200" v-if="layout.includes('delete')">
                <template #reference>
                    <el-button type="danger" size="small">批量删除</el-button>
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
const props = defineProps({
    layout: Array,
    default: ['create', 'refresh']
})
defineEmits(['create', 'refresh', 'delete','download'])
</script>

<style scoped>
.f-refresh {
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: flex-end;
}
</style>