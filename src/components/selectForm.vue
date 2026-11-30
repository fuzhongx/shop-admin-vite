<template>
    <div>
        <el-form :model="selectForm" ref="selectFormRef" :inline="true" @submit.prevent="getData">
            <el-row :gutter="20" class="items-center">
                <el-col :span="8" :offset="0">
                    <el-form-item label="时间段">
                        <el-radio-group v-model="selectForm.type" size="">
                            <el-radio-button :value="item.key" v-for="item in timeTabs" :key="item.key" @change="getData">{{
                                item.name }}</el-radio-button>
                        </el-radio-group>
                    </el-form-item>
                </el-col>
                <el-col :span="6" :offset="0">
                    <el-form-item label="关键字">
                        <el-input v-model="selectForm.title" placeholder="用户名称" clearable></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="10" :offset="0" class="flex items-center" v-if="selectFormShow">
                    <el-form-item label="时间段">
                        <el-config-provider :locale="zhCn">
                            <el-date-picker v-model="startAndEndTime" type="datetimerange" start-placeholder="开始时间"
                                end-placeholder="结束时间" date-format="YYYY-MM-DD" format="YYYY-MM-DD"
                                value-format="YYYY-MM-DD" @change="handleChangeTime" />
                        </el-config-provider>
                    </el-form-item>
                </el-col>

                <el-col :span="6" :offset="0" v-if="selectFormShow">
                    <el-form-item label="用户类型">
                        <el-select v-model="selectForm.level" value-key="" placeholder="" clearable filterable @change="">
                            <el-option v-for="item in levelList" :key="item.id" :label="item.value" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>

                <el-col :span="6" :offset="0">
                    <div class="flex justify-end h-[50px]">
                        <el-button type="primary" @click="getData">搜索</el-button>
                        <el-button @click="resetForm">重置</el-button>
                        <el-button @click="openSelectForm" text type="primary">
                            {{ !selectFormShow ? '展开' : '收缩' }}
                            <el-icon>
                                <ArrowUp v-if="selectFormShow" />
                                <ArrowDown v-else />
                            </el-icon>
                        </el-button>
                    </div>
                </el-col>
            </el-row>
        </el-form>
    </div>
</template>
<script setup>
defineProps({
    selectForm: Object,
    selectFormShow: String
})

const emit = defineEmits(['submit'])
const getData = () => {
    emit('submit')
}

const resetForm=()=>getData()

const openSelectForm = () => {
    selectFormShow.value = !selectFormShow.value
}

</script>