<template>
  <el-dialog
    :model-value="true"
    :title="application ? '编辑申请' : '新建申请'"
    width="500px"
    @close="$emit('close')"
  >
    <el-form :model="form" label-width="100px" label-position="top">
      <el-form-item label="公司名称" required>
        <el-input v-model="form.company" placeholder="请输入公司名称" />
      </el-form-item>

      <el-form-item label="岗位名称" required>
        <el-input v-model="form.position" placeholder="请输入岗位名称" />
      </el-form-item>

      <el-form-item label="工作地点">
        <el-input v-model="form.location" placeholder="如：北京、上海" />
      </el-form-item>

      <el-form-item label="状态" required>
        <el-select v-model="form.status" style="width: 100%">
          <el-option
            v-for="(config, key) in STATUS_CONFIG"
            :key="key"
            :label="config.label"
            :value="key"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="优先级">
        <el-radio-group v-model="form.priority">
          <el-radio-button label="high">高</el-radio-button>
          <el-radio-button label="medium">中</el-radio-button>
          <el-radio-button label="low">低</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="投递渠道">
        <el-select v-model="form.source" style="width: 100%" clearable>
          <el-option
            v-for="source in SOURCE_OPTIONS"
            :key="source"
            :label="source"
            :value="source"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="截止日期">
        <el-date-picker
          v-model="form.deadline"
          type="date"
          placeholder="选择截止日期"
          style="width: 100%"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
        />
      </el-form-item>

      <el-form-item label="备注">
        <el-input
          v-model="form.notes"
          type="textarea"
          :rows="3"
          placeholder="添加备注..."
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <el-button @click="$emit('close')">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { STATUS_CONFIG, SOURCE_OPTIONS } from '../data/defaultData.js'

const props = defineProps({
  application: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'save'])

const form = ref({
  company: '',
  position: '',
  location: '',
  status: 'wishlist',
  priority: 'medium',
  source: '',
  deadline: '',
  notes: '',
  materials: [],
  timeline: [],
  contacts: []
})

// 编辑模式：填充表单
watch(() => props.application, (app) => {
  if (app) {
    form.value = { ...form.value, ...app }
  }
}, { immediate: true })

function handleSave() {
  if (!form.value.company || !form.value.position) {
    ElMessage.warning('请填写公司名称和岗位名称')
    return
  }
  emit('save', { ...form.value })
}
</script>
