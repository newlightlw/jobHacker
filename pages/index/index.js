const app = getApp()

Page({
  data: {
    userInfo: {},
    greetingText: '',
    todayDate: '',
    todayFortune: {
      score: 85,
      summary: '今日运势不错，适合主动出击',
      tip: '今天是投递简历和面试准备的好日子，保持积极心态！',
      luckyColor: '#FFD700',
      luckyColorName: '金黄色',
      luckyNumber: 8
    },
    todayAdvice: {
      good: ['主动提问展现求知欲', '穿着得体显专业', '提前到达显重视', '准备充分的自我介绍'],
      bad: ['迟到或匆忙赶到', '过度紧张影响发挥', '回答问题过于简短', '忘记准备问题']
    },
    // 好运锦囊数据
    luckyBags: [
      {
        id: 1,
        title: '面试锦囊',
        icon: '🎯',
        opened: false,
        content: '今日面试运势极佳！记住保持自信的微笑，展现你的专业能力。面试官会被你的真诚和实力所打动。',
        tips: [
          '提前15分钟到达面试地点',
          '准备3个有深度的问题询问面试官',
          '用STAR法则回答行为面试题',
          '展示你对公司文化的了解'
        ],
        reward: 15
      },
      {
        id: 2,
        title: '技能锦囊',
        icon: '📚',
        opened: false,
        content: '学习新技能的最佳时机到了！今天你的学习效率会特别高，选择一个你感兴趣的技能开始学习吧。',
        tips: [
          '选择与目标岗位相关的技能',
          '制定30天学习计划',
          '加入相关学习社群',
          '每天至少投入1小时学习时间'
        ],
        reward: 20
      },
      {
        id: 3,
        title: '人脉锦囊',
        icon: '🤝',
        opened: false,
        content: '今天是拓展人脉的好日子！主动联系行业前辈或同行，你会收获意想不到的机会和建议。',
        tips: [
          '在LinkedIn上连接行业专家',
          '参加线上行业交流活动',
          '主动分享有价值的内容',
          '真诚地表达学习和交流的意愿'
        ],
        reward: 12
      }
    ],
    selectedBag: null,
    todayReward: 0,
    dailyTasks: [
      { id: 1, text: '完善个人简历', completed: false, reward: 10 },
      { id: 2, text: '投递3份心仪岗位', completed: false, reward: 15 },
      { id: 3, text: '学习一个新技能', completed: true, reward: 20 },
      { id: 4, text: '练习面试自我介绍', completed: false, reward: 12 },
      { id: 5, text: '关注目标公司动态', completed: false, reward: 8 }
    ],
    completedTasks: 1,
    totalTasks: 5,
    todayReward: 20,
    companyName: '',
    positionName: '',
    matchResult: null,
    recentUpdates: [
      {
        id: 1,
        avatar: '👩‍💼',
        content: '刚刚收到心仪公司的面试邀请！感谢好运加持 🎉',
        time: '2分钟前'
      },
      {
        id: 2,
        avatar: '👨‍💻',
        content: '今天的技能学习打卡完成✅ 每天进步一点点',
        time: '10分钟前'
      },
      {
        id: 3,
        avatar: '👩‍🎓',
        content: '面试顺利通过！运势真的很准呢 💪',
        time: '1小时前'
      }
    ]
  },

  onLoad: function () {
    this.initPage()
  },

  onShow: function () {
    this.getUserInfo()
    this.updateGreeting()
    this.loadTodayFortune()
    this.updateTaskProgress()
  },

  // 初始化页面
  initPage: function () {
    const now = new Date()
    this.setData({
      todayDate: this.formatDate(now)
    })
  },

  // 获取用户信息
  getUserInfo: function () {
    const userInfo = app.globalData.userInfo
    if (userInfo) {
      this.setData({
        userInfo: userInfo
      })
    } else {
      // 设置默认用户信息，避免在页面生命周期中调用getUserProfile
      this.setData({
        userInfo: {
          nickName: '求职者',
          avatarUrl: ''
        }
      })
    }
  },

  // 点击获取用户信息（由用户主动触发）
  onGetUserInfo: function () {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        app.globalData.userInfo = res.userInfo
        this.setData({
          userInfo: res.userInfo
        })
        wx.showToast({
          title: '获取成功',
          icon: 'success'
        })
      },
      fail: (err) => {
        console.log('获取用户信息失败', err)
        wx.showToast({
          title: '获取失败',
          icon: 'none'
        })
      }
    })
  },

  // 更新问候语
  updateGreeting: function () {
    const hour = new Date().getHours()
    let greeting = ''
    
    if (hour < 6) {
      greeting = '夜深了，早点休息哦 🌙'
    } else if (hour < 12) {
      greeting = '早上好，新的一天加油！ ☀️'
    } else if (hour < 18) {
      greeting = '下午好，继续努力！ 💪'
    } else {
      greeting = '晚上好，今天辛苦了！ 🌆'
    }
    
    this.setData({
      greetingText: greeting
    })
  },

  // 加载今日运势
  loadTodayFortune: function () {
    // 这里可以调用API获取运势数据
    // 暂时使用模拟数据
    const fortune = this.generateTodayFortune()
    this.setData({
      todayFortune: fortune
    })
  },

  // 更新任务进度
  updateTaskProgress: function () {
    const { dailyTasks } = this.data
    const completedTasks = dailyTasks.filter(task => task.completed).length
    const totalReward = dailyTasks
      .filter(task => task.completed)
      .reduce((sum, task) => sum + task.reward, 0)
    
    this.setData({
      completedTasks: completedTasks,
      totalTasks: dailyTasks.length,
      todayReward: totalReward
    })
  },

  // 生成今日运势
  generateTodayFortune: function () {
    const scores = [75, 80, 85, 90, 95]
    const summaries = [
      '今日运势平稳，适合稳扎稳打',
      '今日运势不错，适合主动出击', 
      '今日运势很好，把握机会',
      '今日运势极佳，大胆尝试',
      '今日运势爆棚，无往不利'
    ]
    const tips = [
      '保持耐心，机会就在前方',
      '今天是投递简历和面试准备的好日子，保持积极心态！',
      '适合主动联系HR或参加面试',
      '今天特别适合展示自己的才华',
      '所有的努力都会有回报，相信自己！'
    ]
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4']
    const colorNames = ['金黄色', '珊瑚红', '薄荷绿', '天空蓝', '薄荷绿']
    
    const randomIndex = Math.floor(Math.random() * 5)
    
    return {
      score: scores[randomIndex],
      summary: summaries[randomIndex],
      tip: tips[randomIndex],
      luckyColor: colors[randomIndex],
      luckyColorName: colorNames[randomIndex],
      luckyNumber: Math.floor(Math.random() * 9) + 1
    }
  },

  // 生成今日建议
  generateTodayAdvice: function () {
    const goodAdvice = [
      ['主动提问展现求知欲', '穿着得体显专业', '提前到达显重视', '准备充分的自我介绍'],
      ['展示学习能力', '保持眼神交流', '准备相关案例', '了解公司文化'],
      ['突出核心技能', '表达加入意愿', '准备深度问题', '展现团队合作精神']
    ]
    
    const badAdvice = [
      ['迟到或匆忙赶到', '过度紧张影响发挥', '回答问题过于简短', '忘记准备问题'],
      ['频繁查看手机', '说前公司坏话', '过分谦虚或自大', '穿着过于随意'],
      ['准备不充分', '回避薪资话题', '表现的漫不经心', '忘记带简历']
    ]
    
    const randomIndex = Math.floor(Math.random() * 3)
    
    return {
      good: goodAdvice[randomIndex],
      bad: badAdvice[randomIndex]
    }
  },

  // 开启好运锦囊
  openLuckyBag: function(e) {
    const bagId = e.currentTarget.dataset.id
    const bags = this.data.luckyBags
    const selectedBag = bags.find(bag => bag.id === bagId)
    
    if (!selectedBag.opened) {
      // 标记为已开启
      const updatedBags = bags.map(bag => {
        if (bag.id === bagId) {
          return { ...bag, opened: true }
        }
        return bag
      })
      
      // 增加好运值
      const newReward = this.data.todayReward + selectedBag.reward
      
      this.setData({
        luckyBags: updatedBags,
        selectedBag: selectedBag,
        todayReward: newReward
      })
      
      // 显示开启动画
      this.triggerBagAnimation(bagId)
      
      // 显示奖励提示
      wx.showToast({
        title: `获得 ${selectedBag.reward} 好运值！`,
        icon: 'success',
        duration: 2000
      })
    } else {
      // 已开启的锦囊，直接显示内容
      this.setData({
        selectedBag: selectedBag
      })
    }
  },

  // 关闭锦囊内容
  closeBagContent: function() {
    this.setData({
      selectedBag: null
    })
  },

  // 触发锦囊开启动画
  triggerBagAnimation: function(bagId) {
    // 添加动画效果
    const animation = wx.createAnimation({
      duration: 500,
      timingFunction: 'ease-in-out'
    })
    
    animation.scale(1.2).step()
    animation.scale(1).step()
    
    this.setData({
      [`bagAnimation${bagId}`]: animation.export()
    })
  },

  // 公司名称输入
  onCompanyInput: function (e) {
    this.setData({
      companyName: e.detail.value
    })
  },

  // 岗位名称输入
  onPositionInput: function (e) {
    this.setData({
      positionName: e.detail.value
    })
  },

  // 分析匹配度
  analyzeMatch: function () {
    const { companyName, positionName } = this.data
    
    if (!companyName || !positionName) {
      wx.showToast({
        title: '请输入完整信息',
        icon: 'none'
      })
      return
    }
    
    // 模拟分析过程
    wx.showLoading({
      title: '分析中...'
    })
    
    setTimeout(() => {
      wx.hideLoading()
      const result = this.generateMatchResult(companyName, positionName)
      this.setData({
        matchResult: result
      })
    }, 2000)
  },

  // 生成匹配结果
  generateMatchResult: function (company, position) {
    const scores = [65, 72, 78, 85, 92]
    const analyses = [
      '根据您的背景分析，与该岗位匹配度一般，建议提升相关技能',
      '您的经验与岗位要求较为匹配，有一定竞争优势',
      '您的技能背景与岗位需求匹配度较高，建议积极申请',
      '您的综合能力与岗位要求高度匹配，成功率很高',
      '完美匹配！您就是这个岗位的理想人选'
    ]
    
    const suggestions = [
      ['加强相关技术技能学习', '了解行业最新趋势', '准备相关项目经验'],
      ['深入了解公司业务', '准备技术面试题目', '完善项目作品集'],
      ['研究公司文化和价值观', '准备行为面试问题', '联系内部员工了解情况'],
      ['准备薪资谈判策略', '了解团队结构', '准备入职后的工作计划'],
      ['保持自信心态', '准备详细的自我介绍', '展现对公司的热情']
    ]
    
    const randomIndex = Math.floor(Math.random() * 5)
    
    return {
      score: scores[randomIndex],
      analysis: analyses[randomIndex],
      suggestions: suggestions[randomIndex]
    }
  },

  // 跳转到运势详情页
  goToFortune: function () {
    wx.navigateTo({
      url: '/pages/fortune/fortune'
    })
  },

  goToSkillAnalysis: function () {
    wx.navigateTo({
      url: '/pages/skills/skills'
    })
  },

  goToJobMatch: function () {
    wx.navigateTo({
      url: '/pages/skills/skills'
    })
  },

  goToAIChat: function () {
    wx.navigateTo({
      url: '/pages/chat/chat'
    })
  },

  goToCommunity: function () {
    wx.navigateTo({
      url: '/pages/community/community'
    })
  },

  // 格式化日期
  formatDate: function (date) {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekdays = ['日', '一', '二', '三', '四', '五', '六']
    const weekday = weekdays[date.getDay()]
    
    return `${year}年${month}月${day}日 星期${weekday}`
  }
})