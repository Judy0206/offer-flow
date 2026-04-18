// 解析相对时间，返回实际日期
export function getRelativeDate(deadline) {
  if (!deadline) return null

  if (typeof deadline === 'string' && deadline.startsWith('relative:')) {
    const parts = deadline.split(':')
    const days = parseInt(parts[1]) || 0
    const date = new Date()
    date.setDate(date.getDate() + days)
    date.setHours(23, 59, 59, 999)
    return date
  }

  return new Date(deadline)
}

// 获取倒计时状态
export function getDeadlineStatus(deadline) {
  if (!deadline) return { days: null, text: '', urgent: false, expired: false }

  const targetDate = getRelativeDate(deadline)
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const diff = targetDate - now
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24))

  if (days <= 0) {
    return { days, text: '已截止', urgent: false, expired: true }
  }
  if (days === 1) {
    return { days, text: '⚠️ 今天截止', urgent: true, expired: false }
  }
  if (days <= 3) {
    return { days, text: `⚠️ 仅剩 ${days} 天`, urgent: true, expired: false }
  }
  if (days <= 7) {
    return { days, text: `${days} 天后`, urgent: false, expired: false }
  }
  return { days, text: `${days} 天后`, urgent: false, expired: false }
}

// 格式化日期显示
export function formatDate(dateStr) {
  if (!dateStr) return ''

  const date = getRelativeDate(dateStr)
  if (!date) return ''

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// 格式化时间线日期
export function formatTimelineDate(dateStr) {
  if (!dateStr) return ''

  // 处理相对时间
  if (typeof dateStr === 'string' && dateStr.startsWith('relative:')) {
    const parts = dateStr.split(':')
    const days = parseInt(parts[1]) || 0
    const date = new Date()
    date.setDate(date.getDate() + days)
    return formatDate(date)
  }

  const date = new Date(dateStr)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days}天前`

  return formatDate(dateStr)
}
