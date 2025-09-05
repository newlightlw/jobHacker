const app = getApp()

Page({
  data: {
    userInfo: {},
    stats: {
      resumeScore: 85,
      skillCount: 12,
      completeness: 65
    },
    personalityResult: '',
    resumeCount: 2
  },

  onLoad() {
    this.loadUserProfile()
    this.calculateCompleteness()
  },

  onShow() {
    this.loadUserProfile()
  },

  // 加载用户资料
  loadUserProfile() {
    const userInfo = app.globalData.userInfo || {}
    this.setData({
      userInfo: {
        nickname: userInfo.nickname || '设置昵称',
        avatar: userInfo.avatar || '',
        jobTitle: userInfo.jobTitle || '求职者',
        location: userInfo.location || '设置所在地'
      }
    })

    // 加载性格测试结果
    const personalityResult = wx.getStorageSync('personalityResult')
    if (personalityResult) {
      this.setData({
        personalityResult: personalityResult
      })
    }

    // 加载简历数量
    const resumes = wx.getStorageSync('userResumes') || []
    this.setData({
      resumeCount: resumes.length
    })
  },

  // 计算资料完整度
  calculateCompleteness() {
    const { userInfo } = this.data
    let completeness = 0
    
    // 基础信息权重
    if (userInfo.nickname && userInfo.nickname !== '设置昵称') completeness += 15
    if (userInfo.avatar) completeness += 10
    if (userInfo.jobTitle && userInfo.jobTitle !== '求职者') completeness += 15
    if (userInfo.location && userInfo.location !== '设置所在地') completeness += 10
    
    // 性格测试权重
    if (this.data.personalityResult) completeness += 20
    
    // 简历权重
    if (this.data.resumeCount > 0) completeness += 20
    
    // 技能评估权重
    const skillAssessment = wx.getStorageSync('skillAssessment')
    if (skillAssessment) completeness += 10

    this.setData({
      'stats.completeness': Math.min(completeness, 100)
    })
  },

  // 选择头像
  chooseAvatar() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath
        this.setData({
          'userInfo.avatar': tempFilePath
        })
        
        // 保存到全局数据
        app.globalData.userInfo.avatar = tempFilePath
        
        // 这里可以上传到服务器
        this.uploadAvatar(tempFilePath)
      }
    })
  },

  // 上传头像
  uploadAvatar(filePath) {
    wx.showLoading({ title: '上传中...' })
    
    // 模拟上传过程
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '头像更新成功',
        icon: 'success'
      })
    }, 1500)
  },

  // 编辑资料
  editProfile() {
    wx.navigateTo({
      url: '/pages/profile/edit/edit'
    })
  },

  // 基本信息
  goToBasicInfo() {
    wx.navigateTo({
      url: '/pages/profile/basic/basic'
    })
  },

  // 求职意向
  goToJobIntent() {
    wx.navigateTo({
      url: '/pages/profile/job-intent/job-intent'
    })
  },

  // 性格测试
  goToPersonalityTest() {
    wx.navigateTo({
      url: '/pages/profile/personality-test/personality-test'
    })
  },

  // 技能评估
  goToSkillAssessment() {
    wx.navigateTo({
      url: '/pages/profile/skill-assessment/skill-assessment'
    })
  },

  // 简历管理
  goToResumeManage() {
    wx.navigateTo({
      url: '/pages/profile/resume/resume'
    })
  },

  // 上传简历
  uploadResume() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['pdf', 'doc', 'docx'],
      success: (res) => {
        const file = res.tempFiles[0]
        this.parseResume(file)
      },
      fail: () => {
        wx.showToast({
          title: '请选择PDF或Word文档',
          icon: 'none'
        })
      }
    })
  },

  // 解析简历
  parseResume(file) {
    wx.showLoading({ title: '解析中...' })
    
    // 模拟简历解析过程
    setTimeout(() => {
      wx.hideLoading()
      
      const resumeData = {
        id: Date.now(),
        name: file.name,
        size: file.size,
        uploadTime: new Date().toISOString(),
        parsed: {
          name: '张三',
          phone: '138****8888',
          email: 'zhangsan@example.com',
          education: '本科',
          experience: '3年工作经验',
          skills: ['JavaScript', 'Vue.js', 'Node.js']
        }
      }
      
      // 保存简历数据
      const resumes = wx.getStorageSync('userResumes') || []
      resumes.push(resumeData)
      wx.setStorageSync('userResumes', resumes)
      
      this.setData({
        resumeCount: resumes.length
      })
      
      wx.showToast({
        title: '简历解析完成',
        icon: 'success'
      })
      
      // 跳转到简历详情页
      wx.navigateTo({
        url: `/pages/profile/resume/detail/detail?id=${resumeData.id}`
      })
    }, 2000)
  },

  // 成长记录
  goToGrowthRecord() {
    wx.navigateTo({
      url: '/pages/profile/growth/growth'
    })
  },

  // 完善资料
  completeProfile() {
    const { stats } = this.data
    
    if (stats.completeness < 30) {
      this.goToBasicInfo()
    } else if (stats.completeness < 50) {
      this.goToPersonalityTest()
    } else if (stats.completeness < 70) {
      this.uploadResume()
    } else {
      this.goToSkillAssessment()
    }
  },

  // 分享资料
  onShareAppMessage() {
    return {
      title: '我在职位运势宝完善了个人资料',
      path: '/pages/index/index',
      imageUrl: '' // 移除图片引用，使用默认分享图
    }
  }
})