<template>
  <el-dialog
    :model-value="true"
    :title="application.company + ' - ' + application.position"
    width="600px"
    @close="$emit('close')"
  >
    <div class="detail-content">
      <!-- 基本信息 -->
      <div class="section">
        <h4>基本信息</h4>
        <div class="info-grid">
          <div class="info-item">
            <span class="label">状态</span>
            <el-tag :color="STATUS_CONFIG[application.status]?.bgColor" :style="{ color: STATUS_CONFIG[application.status]?.color }">
              {{ STATUS_CONFIG[application.status]?.label }}
            </el-tag>
          </div>
          <div class="info-item">
            <span class="label">优先级</span>
            <el-tag :color="PRIORITY_CONFIG[application.priority]?.color" effect="dark" size="small">
              {{ PRIORITY_CONFIG[application.priority]?.label }}
            </el-tag>
          </div>
          <div class="info-item">
            <span class="label">工作地点</span>
            <span>{{ application.location || '未设置' }}</span>
          </div>
          <div class="info-item">
            <span class="label">投递渠道</span>
            <span>{{ application.source || '未设置' }}</span>
          </div>
          <div class="info-item">
            <span class="label">截止日期</span>
            <span :class="{ 'urgent-warning': deadlineStatus.urgent }">
              {{ formatDate(application.deadline) }}
              <template v-if="deadlineStatus.text">({{ deadlineStatus.text }})</template>
            </span>
          </div>
        </div>
      </div>

      <!-- 时间线 -->
      <div class="section">
        <h4>时间线</h4>
        <el-timeline>
          <el-timeline-item
            v-for="(event, index) in application.timeline"
            :key="index"
            :timestamp="formatTimelineDate(event.date)"
            :type="event.auto ? 'primary' : 'success'"
            placement="top"
          >
            {{ event.event }}
          </el-timeline-item>
        </el-timeline>
        <el-button size="small" @click="showAddEvent = true">
          <el-icon><Plus /></el-icon>
          添加事件
        </el-button>
      </div>

      <!-- 材料清单 -->
      <div class="section">
        <h4>材料清单</h4>
        <div class="materials-list">
          <div
            v-for="(material, index) in application.materials"
            :key="index"
            class="material-item"
          >
            <el-checkbox
              :model-value="material.completed"
              @change="(val) => toggleMaterial(index, val)"
            >
              {{ material.name }}
            </el-checkbox>
          </div>
        </div>
        <el-button size="small" @click="showAddMaterial = true">
          <el-icon><Plus /></el-icon>
          添加材料
        </el-button>
      </div>

      <!-- 联系人 -->
      <div v-if="application.contacts && application.contacts.length > 0" class="section">
        <h4>关联联系人</h4>
        <div class="contacts-list">
          <div v-for="(contact, index) in application.contacts" :key="index" class="contact-item">
            <span class="contact-name">{{ contact.name }}</span>
            <span class="contact-value">{{ contact.value }}</span>
          </div>
        </div>
      </div>

      <!-- 备注 -->
      <div class="section">
        <h4>备注</h4>
        <el-input
          v-model="localNotes"
          type="textarea"
          :rows="3"
          placeholder="添加备注..."
          @blur="updateNotes"
        />
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleEdit">编辑</el-button>
        <el-button type="primary" @click="$emit('close')">关闭</el-button>
      </div>
    </template>

    <!-- 添加事件弹窗 -->
    <el-dialog v-model="showAddEvent" title="添加事件" width="400px" append-to-body>
      <el-input v-model="newEvent" placeholder="事件内容" />
      <template #footer>
        <el-button @click="showAddEvent = false">取消</el-button>
        <el-button type="primary" @click="addEvent">确定</el-button>
      </template>
    </el-dialog>

    <!-- 添加材料弹窗 -->
    <el-dialog v-model="showAddMaterial" title="添加材料" width="400px" append-to-body>
      <el-input v-model="newMaterial" placeholder="材料名称" />
      <template #footer>
        <el-button @click="showAddMaterial = false">取消</el-button>
        <el-button type="primary" @click="addMaterial">确定</el-button>
      </template>
    </el-dialog>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { STATUS_CONFIG, PRIORITY_CONFIG } from '../data/defaultData.js'
import { getDeadlineStatus, formatDate, formatTimelineDate } from '../utils/dateUtils.js'

const props = defineProps({
  application: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'update', 'edit'])

const showAddEvent = ref(false)
const showAddMaterial = ref(false)
const newEvent = ref('')
const newMaterial = ref('')
const localNotes = ref(props.application.notes || '')

// 倒计时状态
const deadlineStatus = computed(() => {
  return getDeadlineStatus(props.application.deadline)
})

// 切换材料完成状态
function toggleMaterial(index, completed) {
  const app = { ...props.application }
  app.materials = [...app.materials]
  app.materials[index] = { ...app.materials[index], completed }
  emit('update', app)
}

// 添加事件
function addEvent() {
  if (!newEvent.value.trim()) return
  const app = { ...props.application }
  app.timeline = [
    { date: new Date().toISOString(), event: newEvent.value, auto: false },
    ...(app.timeline || [])
  ]
  emit('update', app)
  newEvent.value = ''
  showAddEvent.value = false
}

// 添加材料
function addMaterial() {
  if (!newMaterial.value.trim()) return
  const app = { ...props.application }
  app.materials = [
    ...(app.materials || []),
    { name: newMaterial.value, completed: false }
  ]
  emit('update', app)
  newMaterial.value = ''
  showAddMaterial.value = false
}

// 更新备注
function updateNotes() {
  if (localNotes.value !== props.application.notes) {
    const app = { ...props.application, notes: localNotes.value }
    emit('update', app)
  }
}

// 编辑
function handleEdit() {
  emit('edit', props.application)
  emit('close')
}
</script>

<style scoped>
.detail-content {
  max-height: 60vh;
  overflow-y: auto;
}

.section {
  margin-bottom: 24px;
}

.section h4 {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-item .label {
  color: #6b7280;
  font-size: 13px;
  min-width: 70px;
}

.materials-list {
  margin-bottom: 12px;
}

.material-item {
  padding: 8px 0;
}

.contacts-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #f9fafb;
  border-radius: 6px;
}

.contact-name {
  font-weight: 500;
  color: #374151;
}

.contact-value {
  color: #6b7280;
  font-size: 13px;
}

.urgent-warning {
  color: #dc2626;
  font-weight: 600;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
</style>
