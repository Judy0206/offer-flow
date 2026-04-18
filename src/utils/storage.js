const STORAGE_KEY = 'offer-flow-applications'

// 加载申请数据
export function loadApplications() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch (e) {
    console.error('加载数据失败:', e)
    return null
  }
}

// 保存申请数据
export function saveApplications(applications) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    return true
  } catch (e) {
    console.error('保存数据失败:', e)
    return false
  }
}

// 清空数据
export function clearApplications() {
  localStorage.removeItem(STORAGE_KEY)
}
