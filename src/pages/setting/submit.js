import { updateSysConfig } from '@/api/sysConfig';
import { toast } from '@/composables/util.js';
import { FromDrawerRef, form, getData } from './buy.vue';

export const submit = () => {
    FromDrawerRef.value.showLoading();
    updateSysConfig(form).then(res => {
        toast('修改成功');
        getData();
    }).finally(() => {
        FromDrawerRef.value.hideLoading();
        FromDrawerRef.value.close();
    });
};
