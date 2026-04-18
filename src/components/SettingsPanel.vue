<template>
  <el-dialog
    :model-value="true"
    title="设置"
    width="400px"
    @close="$emit('close')"
  >
    <div class="settings-content">
      <div class="setting-item">
        <div class="setting-info">
          <h4>重置演示数据</h4>
          <p>将所有数据恢复为默认演示状态，适合演示前使用。</p>
        </div>
        <el-button type="warning" @click="confirmReset">
          重置数据
        </el-button>
      </div>

      <el-divider />

      <div class="setting-item">
        <div class="setting-info">
          <h4>清空所有数据</h4>
          <p>删除所有申请记录，清空看板。</p>
        </div>
        <el-button type="danger" @click="confirmClear">
          清空数据
        </el-button>
      </div>

      <el-divider />

      <div class="about-section">
        <h4>关于 Offer Flow</h4>
        <p>求职申请管理看板 - 让求职更有条理</p>
        <p class="version">版本 1.0.0</p>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ElMessageBox, ElMessage } from 'element-plus'

const emit = defineEmits(['close', 'reset'])

async function confirmReset() {
  try {
    await ElMessageBox.confirm(
      '确定要重置为默认演示数据吗？当前数据将被覆盖。',
      '重置确认',
      {
        confirmButtonText: '确定重置',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    emit('reset')
    ElMessage.success('数据已重置')
  } catch (e) {
    // 用户取消
  }
}

async function confirmClear() {
  try {
    await ElMessageBox.confirm(
      '确定要清空所有数据吗？此操作不可恢复。',
      '清空确认',
      {
        confirmButtonText: '确定清空',
        cancelButtonText: '取消',
        type: 'error'
      }
    )
    localStorage.removeItem('offer-flow-applications')
    emit('reset')
    ElMessage.success('数据已清空')
  } catch (e) {
    // 用户取消
  }
}
</script>

<style scoped>
.settings-content {
  padding: 8px 0;
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
}

.setting-info h4 {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
}

.setting-info p {
  font-size: 13px;
  color: #6b7280;
}

.about-section {
  text-align: center;
  padding: 16px 0;
}

.about-section h4 {
  font-size: 15px;
  font-weight: 600;
  color: #4f46e5;
  margin-bottom: 8px;
}

.about-section p {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 4px;
}

.version {
  font-size: 12px;
  color: #9ca3af;
}
</style>
