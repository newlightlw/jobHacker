App({
  globalData: {
    userInfo: null,
    openid: '',
    sessionKey: '',
    userProfile: {
      personality: '',
      interests: [],
      jobIntention: '',
      skills: [],
      resume: null
    },
    fortuneData: {
      todayScore: 0,
      weeklyTrend: [],
      luckyColor: '',
      luckyNumber: 0
    }
  },

  onLaunch: function () {
    console.log('职位运势宝启动')
    this.checkSession()
    this.initUserData()
  },

  checkSession: function() {
    wx.checkSession({
      success: () => {
        console.log('session有效')
      },
      fail: () => {
        this.login()
      }
    })
  },

  login: function() {
    wx.login({
      success: (res) => {
        if (res.code) {
          console.log('登录成功，code:', res.code)
          // 这里可以发送code到后端获取openid
        }
      }
    })
  },

  initUserData: function() {
    const userData = wx.getStorageSync('userProfile')
    if (userData) {
      this.globalData.userProfile = userData
    }
  },

  saveUserData: function(data) {
    this.globalData.userProfile = { ...this.globalData.userProfile, ...data }
    wx.setStorageSync('userProfile', this.globalData.userProfile)
  }
})