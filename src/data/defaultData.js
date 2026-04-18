// 默认演示数据（使用相对时间，确保演示效果永不过期）
export const DEFAULT_DATA = [
  {
    id: 1,
    company: '字节跳动',
    position: '产品经理',
    location: '北京',
    status: 'interview',
    priority: 'high',
    deadline: 'relative:+2', // 2天后截止
    source: '官网',
    notes: '一面面试官关注用户增长经验，准备SQL笔试',
    createdAt: 'relative:-14',
    timeline: [
      { date: 'relative:-2', event: '收到一面邀请，面试官是技术总监', auto: false },
      { date: 'relative:-5', event: '通过笔试，题目是SQL和产品分析', auto: false },
      { date: 'relative:-14', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v3.2-字节产品', completed: true },
      { name: '作品集链接', completed: true },
      { name: 'JD截图', completed: true }
    ],
    contacts: [
      { name: 'HR小王', type: 'email', value: 'wang@bytedance.com' }
    ]
  },
  {
    id: 2,
    company: '腾讯',
    position: '产品运营',
    location: '深圳',
    status: 'test',
    priority: 'high',
    deadline: 'relative:+3', // 3天后笔试
    source: '内推',
    notes: '内推人是学长，微信：wx_tencent_2020',
    createdAt: 'relative:-10',
    timeline: [
      { date: 'relative:-3', event: '收到笔试通知，北森平台', auto: false },
      { date: 'relative:-10', event: '投递成功（内推）', auto: true }
    ],
    materials: [
      { name: '简历v3.0-腾讯运营', completed: true },
      { name: '成绩单', completed: false }
    ],
    contacts: [
      { name: '内推学长', type: 'wechat', value: 'wx_tencent_2020' }
    ]
  },
  {
    id: 3,
    company: '美团',
    position: '后端开发工程师',
    location: '北京',
    status: 'offer',
    priority: 'high',
    deadline: 'relative:+10', // 10天后答复
    source: '牛客网',
    notes: '已发Offer，薪资30K*15，需要10天内答复',
    createdAt: 'relative:-30',
    timeline: [
      { date: 'relative:-1', event: '收到Offer邮件！', auto: false },
      { date: 'relative:-5', event: 'HR面通过，等Offer', auto: false },
      { date: 'relative:-10', event: '二面通过，等HR面', auto: false },
      { date: 'relative:-15', event: '一面通过', auto: false },
      { date: 'relative:-20', event: '通过笔试', auto: false },
      { date: 'relative:-30', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v2.0-美团后端', completed: true },
      { name: 'GitHub项目链接', completed: true }
    ],
    contacts: [
      { name: 'HR李姐', type: 'email', value: 'li@meituan.com' }
    ]
  },
  {
    id: 4,
    company: '阿里巴巴',
    position: '数据分析师',
    location: '杭州',
    status: 'applied',
    priority: 'medium',
    deadline: 'relative:+7',
    source: '官网',
    notes: '需要准备SQL和Python',
    createdAt: 'relative:-5',
    timeline: [
      { date: 'relative:-5', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v3.1-阿里数据', completed: true },
      { name: '作品集', completed: false }
    ],
    contacts: []
  },
  {
    id: 5,
    company: '小红书',
    position: '内容运营',
    location: '上海',
    status: 'wishlist',
    priority: 'medium',
    deadline: 'relative:+14',
    source: '招聘会',
    notes: '校招会上了解到的岗位',
    createdAt: 'relative:-1',
    timeline: [
      { date: 'relative:-1', event: '添加到意向池', auto: true }
    ],
    materials: [
      { name: '简历', completed: false }
    ],
    contacts: []
  },
  {
    id: 6,
    company: '京东',
    position: '前端开发',
    location: '北京',
    status: 'ended',
    priority: 'low',
    deadline: null,
    source: '官网',
    notes: '笔试挂了，SQL题目没做出来',
    createdAt: 'relative:-20',
    timeline: [
      { date: 'relative:-8', event: '收到感谢信', auto: false },
      { date: 'relative:-12', event: '参加笔试', auto: false },
      { date: 'relative:-20', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v1.0', completed: true }
    ],
    contacts: [],
    rejectReason: '笔试未通过，SQL题目准备不足'
  },
  {
    id: 7,
    company: '百度',
    position: '算法工程师',
    location: '北京',
    status: 'interview',
    priority: 'high',
    deadline: 'relative:+1', // 明天面试！
    source: '内推',
    notes: '明天下午3点二面，视频面试',
    createdAt: 'relative:-18',
    timeline: [
      { date: 'relative:-1', event: '收到二面通知', auto: false },
      { date: 'relative:-5', event: '一面通过，问了机器学习基础', auto: false },
      { date: 'relative:-10', event: '通过笔试', auto: false },
      { date: 'relative:-18', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v4.0-百度算法', completed: true },
      { name: '论文链接', completed: true }
    ],
    contacts: [
      { name: '面试官张工', type: 'email', value: 'zhang@baidu.com' }
    ]
  },
  {
    id: 8,
    company: '快手',
    position: '产品经理',
    location: '北京',
    status: 'applied',
    priority: 'medium',
    deadline: 'relative:+5',
    source: '牛客网',
    notes: '',
    createdAt: 'relative:-3',
    timeline: [
      { date: 'relative:-3', event: '投递成功', auto: true }
    ],
    materials: [
      { name: '简历v3.0', completed: true }
    ],
    contacts: []
  }
]

// 状态配置
export const STATUS_CONFIG = {
  wishlist: { label: '意向池', color: '#818cf8', bgColor: '#e0e7ff' },
  applied: { label: '已投递', color: '#3b82f6', bgColor: '#dbeafe' },
  test: { label: '笔试/测评', color: '#f59e0b', bgColor: '#fef3c7' },
  interview: { label: '面试中', color: '#10b981', bgColor: '#d1fae5' },
  offer: { label: 'Offer', color: '#22c55e', bgColor: '#dcfce7' },
  ended: { label: '已结束', color: '#ef4444', bgColor: '#fee2e2' }
}

// 状态顺序
export const STATUS_ORDER = ['wishlist', 'applied', 'test', 'interview', 'offer', 'ended']

// 优先级配置
export const PRIORITY_CONFIG = {
  high: { label: '高', color: '#ef4444' },
  medium: { label: '中', color: '#f59e0b' },
  low: { label: '低', color: '#6b7280' }
}

// 来源选项
export const SOURCE_OPTIONS = ['官网', '内推', '牛客网', 'BOSS直聘', '招聘会', '其他']
