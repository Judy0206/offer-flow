<template>
  <div class="stats-panel">
    <div class="stat-card" v-for="stat in statItems" :key="stat.key">
      <div class="stat-icon" :style="{ background: stat.color }">
        <el-icon><component :is="stat.icon" /></el-icon>
      </div>
      <div class="stat-info">
        <span class="stat-value">{{ stats[stat.key] }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Document, Upload, ChatDotRound, Trophy } from '@element-plus/icons-vue'

defineProps({
  stats: {
    type: Object,
    required: true
  }
})

const statItems = [
  { key: 'total', label: '总申请', color: '#818cf8', icon: Document },
  { key: 'interview', label: '面试中', color: '#34d399', icon: ChatDotRound },
  { key: 'offer', label: 'Offer', color: '#22c55e', icon: Trophy },
  { key: 'ended', label: '已结束', color: '#f87171', icon: Upload }
]
</script>

<style scoped>
.stats-panel {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.stat-card {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
}
</style>
