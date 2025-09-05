const app = getApp()

Page({
  data: {
    // 技能统计数据
    skillStats: [
      { name: '前端开发', level: 75 },
      { name: '后端开发', level: 60 },
      { name: '数据分析', level: 45 },
      { name: '项目管理', level: 55 },
      { name: '沟通协作', level: 80 }
    ],
    
    // 技能树数据
    skillTree: [
      {
        id: 1,
        category: '前端技术',
        skills: [
          {
            id: 101,
            name: 'HTML/CSS',
            icon: '🎨',
            status: 'completed',
            level: 3,
            description: '掌握网页结构和样式设计的基础技能',
            benefits: ['构建响应式网页', '实现美观的用户界面', '提升用户体验']
          },
          {
            id: 102,
            name: 'JavaScript',
            icon: '⚡',
            status: 'unlocked',
            level: 2,
            description: '前端交互逻辑的核心编程语言',
            benefits: ['实现动态交互', '处理用户事件', '操作DOM元素']
          },
          {
            id: 103,
            name: 'Vue.js',
            icon: '💚',
            status: 'locked',
            requirements: 'JavaScript达到3级',
            description: '现代化的前端框架，提升开发效率',
            benefits: ['组件化开发', '数据双向绑定', '生态系统丰富']
          }
        ]
      },
      {
        id: 2,
        category: '后端技术',
        skills: [
          {
            id: 201,
            name: 'Python',
            icon: '🐍',
            status: 'unlocked',
            level: 2,
            description: '简洁易学的编程语言，应用广泛',
            benefits: ['快速开发', '丰富的库支持', '数据处理能力强']
          },
          {
            id: 202,
            name: 'Node.js',
            icon: '🟢',
            status: 'locked',
            requirements: 'JavaScript达到2级',
            description: '基于JavaScript的服务端运行环境',
            benefits: ['全栈开发', '高并发处理', '生态系统完善']
          }
        ]
      },
      {
        id: 3,
        category: '数据技能',
        skills: [
          {
            id: 301,
            name: 'SQL',
            icon: '🗄️',
            status: 'unlocked',
            level: 1,
            description: '数据库查询和管理的标准语言',
            benefits: ['数据查询', '数据分析', '数据库设计']
          },
          {
            id: 302,
            name: 'Excel',
            icon: '📊',
            status: 'completed',
            level: 2,
            description: '数据处理和分析的常用工具',
            benefits: ['数据整理', '图表制作', '函数计算']
          }
        ]
      }
    ],
    
    // 学习路径
    pathOptions: ['前端开发路径', '后端开发路径', '数据分析路径', '产品经理路径'],
    pathIndex: 0,
    currentPath: [
      {
        id: 1,
        title: 'HTML/CSS基础',
        description: '学习网页结构和样式设计基础知识',
        duration: '2周',
        status: 'completed',
        progress: 100
      },
      {
        id: 2,
        title: 'JavaScript核心',
        description: '掌握JavaScript语法和DOM操作',
        duration: '3周',
        status: 'in-progress',
        progress: 65
      },
      {
        id: 3,
        title: 'Vue.js框架',
        description: '学习现代前端框架开发',
        duration: '4周',
        status: 'pending',
        progress: 0
      },
      {
        id: 4,
        title: '项目实战',
        description: '完成完整的前端项目开发',
        duration: '2周',
        status: 'pending',
        progress: 0
      }
    ],
    
    // 资源筛选
    filterOptions: ['全部', '视频', '文章', '课程', '书籍'],
    activeFilter: '全部',
    
    // 学习资源
    allResources: [
      {
        id: 1,
        title: 'Vue.js从入门到精通',
        description: '系统学习Vue.js框架开发',
        type: '视频',
        cover: '📚', // 用emoji代替图片
        rating: 4.8,
        price: 199,
        category: 'course'
      },
      {
        id: 2,
        title: 'JavaScript高级程序设计',
        description: '深入理解JavaScript核心概念',
        type: '书籍',
        cover: '📖', // 用emoji代替图片
        rating: 4.9,
        price: 89,
        category: 'book'
      },
      {
        id: 3,
        title: '前端面试题解析',
        description: '常见前端面试题详细解答',
        type: '文章',
        cover: '📄', // 用emoji代替图片
        rating: 4.6,
        price: 0,
        category: 'article'
      },
      {
        id: 4,
        title: 'React实战开发',
        description: '使用React构建现代Web应用',
        type: '视频',
        cover: '🎯', // 用emoji代替图片
        rating: 4.7,
        price: 299,
        category: 'course'
      }
    ],
    
    // 学习统计
    studyStats: {
      totalHours: 156,
      completedCourses: 8,
      skillPoints: 1250,
      streak: 15
    },
    
    // 弹窗状态
    showSkillModal: false,
    selectedSkill: {}
  },

  onLoad() {
    this.initSkillRadar()
    this.loadUserSkillData()
    this.updateFilteredResources()
  },

  onShow() {
    this.refreshSkillStats()
  },

  // 初始化技能雷达图
  initSkillRadar() {
    const ctx = wx.createCanvasContext('skillRadar', this)
    const centerX = 150
    const centerY = 150
    const radius = 100
    const skills = this.data.skillStats
    
    // 绘制背景网格
    ctx.setStrokeStyle('#e0e0e0')
    ctx.setLineWidth(1)
    
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius * i / 5, 0, 2 * Math.PI)
      ctx.stroke()
    }
    
    // 绘制轴线
    const angleStep = 2 * Math.PI / skills.length
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius
      
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.stroke()
      
      // 绘制标签
      ctx.setFontSize(12)
      ctx.setFillStyle('#666')
      ctx.fillText(skills[i].name, x + Math.cos(angle) * 20, y + Math.sin(angle) * 20)
    }
    
    // 绘制数据区域
    ctx.setFillStyle('rgba(102, 126, 234, 0.3)')
    ctx.setStrokeStyle('#667eea')
    ctx.setLineWidth(2)
    ctx.beginPath()
    
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2
      const value = skills[i].level / 100
      const x = centerX + Math.cos(angle) * radius * value
      const y = centerY + Math.sin(angle) * radius * value
      
      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    
    ctx.draw()
  },

  // 加载用户技能数据
  loadUserSkillData() {
    // 模拟从服务器加载数据
    console.log('加载用户技能数据')
  },

  // 刷新技能统计
  refreshSkillStats() {
    // 模拟更新统计数据
    const stats = this.data.studyStats
    this.setData({
      studyStats: {
        ...stats,
        totalHours: stats.totalHours + Math.floor(Math.random() * 2)
      }
    })
  },

  // 技能节点点击
  onSkillNodeTap(e) {
    const skill = e.currentTarget.dataset.skill
    const canUnlock = this.checkSkillUnlockCondition(skill)
    
    this.setData({
      selectedSkill: {
        ...skill,
        canUnlock
      },
      showSkillModal: true
    })
  },

  // 检查技能解锁条件
  checkSkillUnlockCondition(skill) {
    if (skill.status === 'unlocked' || skill.status === 'completed') {
      return true
    }
    
    // 这里可以添加更复杂的解锁逻辑
    return false
  },

  // 解锁技能
  unlockSkill() {
    const skill = this.data.selectedSkill
    
    if (!skill.canUnlock) {
      wx.showToast({
        title: '不满足解锁条件',
        icon: 'none'
      })
      return
    }
    
    // 更新技能状态
    const skillTree = this.data.skillTree.map(branch => ({
      ...branch,
      skills: branch.skills.map(s => 
        s.id === skill.id 
          ? { ...s, status: 'unlocked', level: (s.level || 0) + 1 }
          : s
      )
    }))
    
    this.setData({
      skillTree,
      showSkillModal: false
    })
    
    wx.showToast({
      title: '技能解锁成功！',
      icon: 'success'
    })
  },

  // 关闭技能弹窗
  closeSkillModal() {
    this.setData({
      showSkillModal: false
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },

  // 学习路径切换
  onPathChange(e) {
    const pathIndex = e.detail.value
    const pathData = this.getPathData(pathIndex)
    
    this.setData({
      pathIndex,
      currentPath: pathData
    })
  },

  // 获取路径数据
  getPathData(index) {
    const paths = {
      0: [ // 前端开发路径
        {
          id: 1,
          title: 'HTML/CSS基础',
          description: '学习网页结构和样式设计基础知识',
          duration: '2周',
          status: 'completed',
          progress: 100
        },
        {
          id: 2,
          title: 'JavaScript核心',
          description: '掌握JavaScript语法和DOM操作',
          duration: '3周',
          status: 'in-progress',
          progress: 65
        },
        {
          id: 3,
          title: 'Vue.js框架',
          description: '学习现代前端框架开发',
          duration: '4周',
          status: 'pending',
          progress: 0
        }
      ],
      1: [ // 后端开发路径
        {
          id: 1,
          title: 'Python基础',
          description: '学习Python编程语言基础',
          duration: '3周',
          status: 'completed',
          progress: 100
        },
        {
          id: 2,
          title: 'Django框架',
          description: '掌握Web后端开发框架',
          duration: '4周',
          status: 'in-progress',
          progress: 40
        }
      ],
      2: [ // 数据分析路径
        {
          id: 1,
          title: 'Excel数据处理',
          description: '掌握Excel数据分析技能',
          duration: '2周',
          status: 'completed',
          progress: 100
        },
        {
          id: 2,
          title: 'SQL数据库',
          description: '学习数据库查询和管理',
          duration: '3周',
          status: 'in-progress',
          progress: 75
        }
      ],
      3: [ // 产品经理路径
        {
          id: 1,
          title: '产品思维',
          description: '培养产品设计思维',
          duration: '2周',
          status: 'pending',
          progress: 0
        }
      ]
    }
    
    return paths[index] || []
  },

  // 学习步骤点击
  onStepTap(e) {
    const step = e.currentTarget.dataset.step
    
    if (step.status === 'pending') {
      wx.showModal({
        title: '开始学习',
        content: `确定要开始学习"${step.title}"吗？`,
        success: (res) => {
          if (res.confirm) {
            this.startLearning(step)
          }
        }
      })
    } else if (step.status === 'in-progress') {
      wx.navigateTo({
        url: `/pages/learning/learning?stepId=${step.id}`
      })
    }
  },

  // 开始学习
  startLearning(step) {
    const currentPath = this.data.currentPath.map(s => 
      s.id === step.id 
        ? { ...s, status: 'in-progress', progress: 5 }
        : s
    )
    
    this.setData({ currentPath })
    
    wx.showToast({
      title: '开始学习！',
      icon: 'success'
    })
  },

  // 资源筛选
  onFilterTap(e) {
    const filter = e.currentTarget.dataset.filter
    this.setData({
      activeFilter: filter
    })
    this.updateFilteredResources()
  },

  // 更新筛选后的资源
  updateFilteredResources() {
    const { allResources, activeFilter } = this.data
    
    let filteredResources = allResources
    
    if (activeFilter !== '全部') {
      filteredResources = allResources.filter(resource => 
        resource.type === activeFilter
      )
    }
    
    this.setData({ filteredResources })
  },

  // 资源点击
  onResourceTap(e) {
    const resource = e.currentTarget.dataset.resource
    
    wx.showModal({
      title: resource.title,
      content: `${resource.description}\n\n评分: ${resource.rating}\n价格: ${resource.price > 0 ? '¥' + resource.price : '免费'}`,
      confirmText: '查看详情',
      success: (res) => {
        if (res.confirm) {
          // 跳转到资源详情页
          wx.navigateTo({
            url: `/pages/resource/resource?id=${resource.id}`
          })
        }
      }
    })
  }
})