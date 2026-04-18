<template>
  <div class="application-card" @click="$emit('click')">
    <!-- 公司和岗位 -->
    <div class="card-header">
      <div class="company-info">
        <span class="company-name">{{ application.company }}</span>
        <span class="position">{{ application.position }}</span>
      </div>
      <el-tag :color="PRIORITY_CONFIG[application.priority]?.color" effect="dark" size="small">
        {{ PRIORITY_CONFIG[application.priority]?.label }}
      </el-tag>
    </div>

    <!-- 地点和来源 -->
    <div class="card-meta">
      <span v-if="application.location">
        <el-icon><Location /></el-icon>
        {{ application.location }}
      </span>
      <span v-if="application.source">{{ application.source }}</span>
    </div>

    <!-- 倒计时 -->
    <div v-if="deadlineStatus.text && application.status !== 'ended' && application.status !== 'offer'" class="deadline">
      <span :class="{ 'urgent-warning': deadlineStatus.urgent }">
        {{ deadlineStatus.text }}
      </span>
    </div>

    <!-- 最近动态 -->
    <div v-if="latestTimeline" class="latest-event">
      <el-icon><Clock /></el-icon>
      <span>{{ latestTimeline.event }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Location, Clock } from '@element-plus/icons-vue'
import { getDeadlineStatus, formatTimelineDate } from '../utils/dateUtils.js'
import { PRIORITY_CONFIG } from '../data/defaultData.js'

const props = defineProps({
  application: {
    type: Object,
    required: true
  }
})

defineEmits(['click'])

// 倒计时状态
const deadlineStatus = computed(() => {
  return getDeadlineStatus(props.application.deadline)
})

// 最近时间线事件
const latestTimeline = computed(() => {
  const timeline = props.application.timeline
  if (!timeline || timeline.length === 0) return null
  const latest = timeline[0]
  return {
    event: latest.event,
    date: formatTimelineDate(latest.date)
  }
})
</script>

<style scoped>
.application-card {
  background: white;
  border-radius: 8px;
  padding: 14px;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  border: 1px solid #e5e7eb;
}

.application-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
  border-color: #818cf8;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.company-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.company-name {
  font-weight: 600;
  font-size: 15px;
  color: #1f2937;
}

.position {
  font-size: 13px;
  color: #6b7280;
}

.card-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 8px;
}

.card-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.deadline {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed #e5e7eb;
  font-size: 13px;
  color: #6b7280;
}

.urgent-warning {
  color: #dc2626;
  font-weight: 600;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.latest-event {
  margin-top: 8px;
  font-size: 12px;
  color: #9ca3af;
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
