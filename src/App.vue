<template>
  <div class="app-container">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-left">
        <h1 class="logo">📋 Offer Flow</h1>
        <span class="subtitle">求职申请管理看板</span>
      </div>
      <div class="header-right">
        <el-button @click="showSettings = true" circle>
          <el-icon><Setting /></el-icon>
        </el-button>
      </div>
    </header>

    <!-- 今日提醒横幅 -->
    <div v-if="urgentCount > 0" class="urgent-banner">
      <el-icon><Warning /></el-icon>
      <span>今日有 <strong>{{ urgentCount }}</strong> 个申请即将截止，请及时处理！</span>
    </div>

    <!-- 统计面板 -->
    <StatsPanel :stats="stats" />

    <!-- 主看板 -->
    <KanbanBoard
      :applications="applications"
      @update="handleUpdate"
      @open-detail="openDetail"
      @create="openCreateForm"
    />

    <!-- 卡片详情弹窗 -->
    <CardDetail
      v-if="showDetail"
      :application="currentApplication"
      @close="showDetail = false"
      @update="handleDetailUpdate"
      @edit="openEditForm"
    />

    <!-- 新建/编辑表单 -->
    <CreateForm
      v-if="showForm"
      :application="editingApplication"
      @close="showForm = false"
      @save="handleSave"
    />

    <!-- 设置面板 -->
    <SettingsPanel
      v-if="showSettings"
      @close="showSettings = false"
      @reset="handleReset"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Warning, Setting } from '@element-plus/icons-vue'
import KanbanBoard from './components/KanbanBoard.vue'
import CardDetail from './components/CardDetail.vue'
import StatsPanel from './components/StatsPanel.vue'
import CreateForm from './components/CreateForm.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import { loadApplications, saveApplications } from './utils/storage.js'
import { getRelativeDate, getDeadlineStatus } from './utils/dateUtils.js'
import { DEFAULT_DATA } from './data/defaultData.js'

// 数据
const applications = ref([])
const showDetail = ref(false)
const showForm = ref(false)
const showSettings = ref(false)
const currentApplication = ref(null)
const editingApplication = ref(null)

// 统计数据
const stats = computed(() => {
  const total = applications.value.length
  const wishlist = applications.value.filter(a => a.status === 'wishlist').length
  const applied = applications.value.filter(a => a.status === 'applied').length
  const test = applications.value.filter(a => a.status === 'test').length
  const interview = applications.value.filter(a => a.status === 'interview').length
  const offer = applications.value.filter(a => a.status === 'offer').length
  const ended = applications.value.filter(a => a.status === 'ended').length

  return { total, wishlist, applied, test, interview, offer, ended }
})

// 紧急数量
const urgentCount = computed(() => {
  return applications.value.filter(a => {
    const status = getDeadlineStatus(a.deadline)
    return status.urgent && a.status !== 'ended' && a.status !== 'offer'
  }).length
})

// 初始化
onMounted(() => {
  const saved = loadApplications()
  if (saved && saved.length > 0) {
    applications.value = saved
  } else {
    applications.value = DEFAULT_DATA
    saveApplications(DEFAULT_DATA)
  }
})

// 更新申请状态
function handleUpdate(app) {
  const index = applications.value.findIndex(a => a.id === app.id)
  if (index !== -1) {
    applications.value[index] = { ...app }
    // 添加时间线记录
    if (!applications.value[index].timeline) {
      applications.value[index].timeline = []
    }
    applications.value[index].timeline.unshift({
      date: new Date().toISOString(),
      event: `状态变更为: ${getStatusName(app.status)}`,
      auto: true
    })
    saveApplications(applications.value)
  }
}

// 打开详情
function openDetail(app) {
  currentApplication.value = app
  showDetail.value = true
}

// 打开创建表单
function openCreateForm() {
  editingApplication.value = null
  showForm.value = true
}

// 打开编辑表单
function openEditForm(app) {
  editingApplication.value = { ...app }
  showForm.value = true
}

// 详情更新
function handleDetailUpdate(app) {
  const index = applications.value.findIndex(a => a.id === app.id)
  if (index !== -1) {
    applications.value[index] = { ...app }
    currentApplication.value = { ...app } // 更新当前显示的数据
    saveApplications(applications.value)
  }
}

// 保存申请
function handleSave(app) {
  if (app.id) {
    // 编辑
    const index = applications.value.findIndex(a => a.id === app.id)
    if (index !== -1) {
      applications.value[index] = { ...app }
    }
  } else {
    // 新建
    app.id = Date.now()
    app.timeline = [{
      date: new Date().toISOString(),
      event: '创建申请',
      auto: true
    }]
    applications.value.push(app)
  }
  saveApplications(applications.value)
  showForm.value = false
}

// 重置数据
function handleReset() {
  applications.value = DEFAULT_DATA
  saveApplications(DEFAULT_DATA)
  showSettings.value = false
}

// 获取状态名称
function getStatusName(status) {
  const map = {
    wishlist: '意向池',
    applied: '已投递',
    test: '笔试/测评',
    interview: '面试中',
    offer: 'Offer',
    ended: '已结束'
  }
  return map[status] || status
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: white;
  border-radius: 12px;
  margin-bottom: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.header-left {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: #4f46e5;
  margin: 0;
}

.subtitle {
  color: #6b7280;
  font-size: 14px;
}

.header-right {
  display: flex;
  gap: 8px;
}

.urgent-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(90deg, #fef3c7, #fde68a);
  border-radius: 8px;
  margin-bottom: 16px;
  color: #92400e;
  font-size: 14px;
}

.urgent-banner strong {
  color: #dc2626;
  font-size: 18px;
}
</style>
