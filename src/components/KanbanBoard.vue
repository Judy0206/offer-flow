<template>
  <div class="kanban-container">
    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="view-tabs">
        <el-button :type="viewMode === 'status' ? 'primary' : 'default'" @click="viewMode = 'status'">
          进度视图
        </el-button>
        <el-button :type="viewMode === 'urgent' ? 'primary' : 'default'" @click="viewMode = 'urgent'">
          紧急视图
        </el-button>
      </div>
      <el-button type="primary" @click="$emit('create')">
        <el-icon><Plus /></el-icon>
        新建申请
      </el-button>
    </div>

    <!-- 看板主体 -->
    <div class="kanban-board">
      <!-- 进度视图 -->
      <template v-if="viewMode === 'status'">
        <div
          v-for="status in STATUS_ORDER"
          :key="status"
          class="kanban-column"
        >
          <div class="column-header" :style="{ borderTopColor: STATUS_CONFIG[status].color }">
            <span class="column-title">{{ STATUS_CONFIG[status].label }}</span>
            <el-badge :value="getApplicationsByStatus(status).length" type="primary" />
          </div>
          <draggable
            :list="getApplicationsByStatus(status)"
            group="applications"
            item-key="id"
            class="column-content"
            :animation="200"
            ghost-class="sortable-ghost"
            @change="(e) => handleDragChange(e, status)"
          >
            <template #item="{ element }">
              <ApplicationCard
                :application="element"
                @click="$emit('open-detail', element)"
              />
            </template>
          </draggable>
        </div>
      </template>

      <!-- 紧急视图 -->
      <template v-else>
        <div class="urgent-view">
          <div class="urgent-section">
            <h3 class="section-title urgent">
              <el-icon><Warning /></el-icon>
              24小时内截止 ({{ urgentApplications.length }})
            </h3>
            <div class="urgent-cards">
              <ApplicationCard
                v-for="app in urgentApplications"
                :key="app.id"
                :application="app"
                @click="$emit('open-detail', app)"
              />
            </div>
          </div>
          <div class="urgent-section">
            <h3 class="section-title warning">
              <el-icon><Clock /></el-icon>
              3天内截止 ({{ upcomingApplications.length }})
            </h3>
            <div class="urgent-cards">
              <ApplicationCard
                v-for="app in upcomingApplications"
                :key="app.id"
                :application="app"
                @click="$emit('open-detail', app)"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import draggable from 'vuedraggable'
import { Plus, Warning, Clock } from '@element-plus/icons-vue'
import ApplicationCard from './ApplicationCard.vue'
import { STATUS_CONFIG, STATUS_ORDER } from '../data/defaultData.js'
import { getDeadlineStatus } from '../utils/dateUtils.js'

const props = defineProps({
  applications: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update', 'open-detail', 'create'])

const viewMode = ref('status')

// 按状态分组
function getApplicationsByStatus(status) {
  return props.applications.filter(app => app.status === status)
}

// 紧急申请（24小时内）
const urgentApplications = computed(() => {
  return props.applications.filter(app => {
    if (app.status === 'ended' || app.status === 'offer') return false
    const status = getDeadlineStatus(app.deadline)
    return status.urgent && status.days <= 1
  })
})

// 即将到来（3天内）
const upcomingApplications = computed(() => {
  return props.applications.filter(app => {
    if (app.status === 'ended' || app.status === 'offer') return false
    const status = getDeadlineStatus(app.deadline)
    return status.urgent && status.days > 1 && status.days <= 3
  })
})

// 拖拽变更
function handleDragChange(event, newStatus) {
  if (event.added) {
    const app = event.added.element
    emit('update', { ...app, status: newStatus })
  }
}
</script>

<style scoped>
.kanban-container {
  margin-top: 16px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.view-tabs {
  display: flex;
  gap: 8px;
}

.kanban-board {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 16px;
}

.kanban-column {
  flex: 0 0 280px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.column-header {
  padding: 16px;
  border-top: 4px solid;
  border-radius: 12px 12px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
}

.column-title {
  font-weight: 600;
  font-size: 15px;
  color: #374151;
}

.column-content {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
  min-height: 100px;
}

/* 紧急视图 */
.urgent-view {
  display: flex;
  gap: 24px;
  width: 100%;
}

.urgent-section {
  flex: 1;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  padding: 20px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  font-size: 16px;
}

.section-title.urgent {
  color: #dc2626;
}

.section-title.warning {
  color: #f59e0b;
}

.urgent-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}
</style>
