const app = getApp()

Page({
  data: {
    currentTab: 'wish',
    currentTopic: 'all',
    rankPeriod: 'week',
    onlineCount: 1247,
    
    // 许愿池数据
    wishStats: {
      total: 8642,
      fulfilled: 3251,
      rate: 38
    },
    
    wishList: [
      {
        id: 1,
        username: '追梦小白',
        avatar: '👩‍💼',
        level: 3,
        content: '希望能在下周的面试中表现出色，顺利拿到心仪的前端开发offer！🙏',
        tags: ['前端开发', '面试', 'offer'],
        timeAgo: '2分钟前',
        blessCount: 23,
        commentCount: 5,
        blessed: false
      },
      {
        id: 2,
        username: '职场新人',
        avatar: '👨‍💻',
        level: 2,
        content: '求职路上好迷茫，希望能找到适合自己的职业方向，加油！💪',
        tags: ['职业规划', '迷茫', '加油'],
        timeAgo: '15分钟前',
        blessCount: 45,
        commentCount: 12,
        blessed: true
      }
    ],
    
    // 还愿墙数据
    thanksList: [
      {
        id: 1,
        username: '成功上岸',
        avatar: '🎉',
        successType: '收到心仪offer',
        originalWish: '希望能通过字节跳动的面试',
        story: '感谢大家的祝福！经过三轮面试，终于收到了字节跳动的offer！面试官很nice，技术问题也不算太难。关键是要保持自信和冷静。',
        images: ['🎆', '🎉'],  // 用emoji代替图片
        timeAgo: '1小时前',
        likeCount: 128,
        commentCount: 34,
        liked: false
      }
    ],
    
    // 交流圈数据
    circleList: [
      {
        id: 1,
        username: '面试达人',
        avatar: '👨‍🎓',
        title: '分享一些面试中的高频算法题',
        content: '最近面试了几家公司，总结了一些高频出现的算法题目，希望对大家有帮助...',
        topicName: '面试经验',
        images: ['📊'],  // 算法图表emoji
        timeAgo: '30分钟前',
        likeCount: 67,
        commentCount: 23,
        liked: false,
        collected: false
      }
    ],
    
    // 排行榜数据
    rankList: [
      {
        id: 1,
        username: '好运王者',
        avatar: '👑',
        description: '本周帮助了52位求职者',
        score: 2580
      },
      {
        id: 2,
        username: '许愿精灵',
        avatar: '🧚‍♀️',
        description: '许愿成功率95%',
        score: 2340
      },
      {
        id: 3,
        username: '面试导师',
        avatar: '👨‍🏫',
        description: '分享了38篇面试经验',
        score: 2180
      }
    ],
    
    myRank: {
      rank: 156,
      score: 680
    },
    
    // 许愿弹窗
    showWishModal: false,
    wishContent: '',
    wishTags: [
      { id: 1, name: '面试', selected: false },
      { id: 2, name: 'offer', selected: false },
      { id: 3, name: '涨薪', selected: false },
      { id: 4, name: '跳槽', selected: false },
      { id: 5, name: '转行', selected: false },
      { id: 6, name: '实习', selected: false }
    ],
    recentActivities: [
      {
        id: 1,
        type: 'wish',
        user: '小明',
        avatar: '😊', // 使用emoji头像
        content: '希望能在年前找到心仪的前端工作！',
        time: '2小时前',
        likes: 12,
        comments: 3
      },
      {
        id: 2,
        type: 'wish',
        user: '小明',
        avatar: '😄', // 使用emoji头像
        content: '希望能在年前找到心仪的前端工作！',
        time: '2小时前',
        likes: 12,
        comments: 3
      }
    ]
  },

  onLoad() {
    this.loadCommunityData()
  },

  onShow() {
    this.updateOnlineCount()
  },

  // 加载社区数据
  loadCommunityData() {
    // 模拟加载数据
    wx.showLoading({ title: '加载中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      // 这里可以调用真实的API
    }, 1000)
  },

  // 更新在线人数
  updateOnlineCount() {
    const count = Math.floor(Math.random() * 100) + 1200
    this.setData({
      onlineCount: count
    })
  },

  // 切换标签页
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      currentTab: tab
    })
    
    // 根据不同标签页加载数据
    switch(tab) {
      case 'wish':
        this.loadWishList()
        break
      case 'thanks':
        this.loadThanksList()
        break
      case 'circle':
        this.loadCircleList()
        break
      case 'rank':
        this.loadRankList()
        break
    }
  },

  // 切换话题
  switchTopic(e) {
    const topic = e.currentTarget.dataset.topic
    this.setData({
      currentTopic: topic
    })
    this.loadCircleList()
  },

  // 切换排行榜周期
  switchRankPeriod(e) {
    const period = e.currentTarget.dataset.period
    this.setData({
      rankPeriod: period
    })
    this.loadRankList()
  },

  // 许愿相关
  makeWish() {
    this.setData({
      showWishModal: true,
      wishContent: ''
    })
  },

  quickWish() {
    this.makeWish()
  },

  closeWishModal() {
    this.setData({
      showWishModal: false
    })
  },

  onWishInput(e) {
    this.setData({
      wishContent: e.detail.value
    })
  },

  selectWishTag(e) {
    const tagId = e.currentTarget.dataset.id
    const tags = this.data.wishTags.map(tag => {
      if (tag.id === tagId) {
        tag.selected = !tag.selected
      }
      return tag
    })
    
    this.setData({
      wishTags: tags
    })
  },

  submitWish() {
    const { wishContent, wishTags } = this.data
    
    if (!wishContent.trim()) {
      wx.showToast({
        title: '请输入愿望内容',
        icon: 'none'
      })
      return
    }
    
    const selectedTags = wishTags.filter(tag => tag.selected).map(tag => tag.name)
    
    wx.showLoading({ title: '许愿中...' })
    
    // 模拟提交许愿
    setTimeout(() => {
      wx.hideLoading()
      
      const newWish = {
        id: Date.now(),
        username: app.globalData.userInfo.nickname || '匿名用户',
        avatar: app.globalData.userInfo.avatar || '😀',  // 默认emoji头像
        level: 1,
        content: wishContent,
        tags: selectedTags,
        timeAgo: '刚刚',
        blessCount: 0,
        commentCount: 0,
        blessed: false
      }
      
      const wishList = [newWish, ...this.data.wishList]
      this.setData({
        wishList,
        showWishModal: false,
        wishContent: '',
        'wishStats.total': this.data.wishStats.total + 1
      })
      
      // 重置标签选择状态
      const resetTags = this.data.wishTags.map(tag => ({ ...tag, selected: false }))
      this.setData({
        wishTags: resetTags
      })
      
      wx.showToast({
        title: '许愿成功！',
        icon: 'success'
      })
      
      // 播放许愿动画效果
      this.playWishAnimation()
    }, 1500)
  },

  // 播放许愿动画
  playWishAnimation() {
    // 这里可以添加粒子效果或其他动画
    console.log('播放许愿动画')
  },

  // 祝福愿望
  blessWish(e) {
    const wishId = e.currentTarget.dataset.id
    const wishList = this.data.wishList.map(wish => {
      if (wish.id === wishId) {
        wish.blessed = !wish.blessed
        wish.blessCount += wish.blessed ? 1 : -1
      }
      return wish
    })
    
    this.setData({ wishList })
    
    if (wishList.find(w => w.id === wishId).blessed) {
      wx.showToast({
        title: '祝福已送达！',
        icon: 'success'
      })
    }
  },

  // 评论愿望
  commentWish(e) {
    const wishId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/community/comment/comment?type=wish&id=${wishId}`
    })
  },

  // 分享愿望
  shareWish(e) {
    const wishId = e.currentTarget.dataset.id
    const wish = this.data.wishList.find(w => w.id === wishId)
    
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 分享成功经验
  shareSuccess() {
    wx.navigateTo({
      url: '/pages/community/share-success/share-success'
    })
  },

  // 点赞成功故事
  likeStory(e) {
    const storyId = e.currentTarget.dataset.id
    const thanksList = this.data.thanksList.map(story => {
      if (story.id === storyId) {
        story.liked = !story.liked
        story.likeCount += story.liked ? 1 : -1
      }
      return story
    })
    
    this.setData({ thanksList })
  },

  // 评论成功故事
  commentStory(e) {
    const storyId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/community/comment/comment?type=story&id=${storyId}`
    })
  },

  // 鼓励他人
  encourageOthers(e) {
    const storyId = e.currentTarget.dataset.id
    wx.showToast({
      title: '鼓励已送达！',
      icon: 'success'
    })
  },

  // 创建帖子
  createPost() {
    wx.navigateTo({
      url: '/pages/community/create-post/create-post'
    })
  },

  // 点赞帖子
  likePost(e) {
    const postId = e.currentTarget.dataset.id
    const circleList = this.data.circleList.map(post => {
      if (post.id === postId) {
        post.liked = !post.liked
        post.likeCount += post.liked ? 1 : -1
      }
      return post
    })
    
    this.setData({ circleList })
  },

  // 评论帖子
  commentPost(e) {
    const postId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/community/comment/comment?type=post&id=${postId}`
    })
  },

  // 收藏帖子
  collectPost(e) {
    const postId = e.currentTarget.dataset.id
    const circleList = this.data.circleList.map(post => {
      if (post.id === postId) {
        post.collected = !post.collected
      }
      return post
    })
    
    this.setData({ circleList })
    
    wx.showToast({
      title: circleList.find(p => p.id === postId).collected ? '收藏成功' : '取消收藏',
      icon: 'success'
    })
  },

  // 分享帖子
  sharePost(e) {
    const postId = e.currentTarget.dataset.id
    wx.showShareMenu({
      withShareTicket: true
    })
  },

  // 预览图片
  previewImage(e) {
    const { urls, current } = e.currentTarget.dataset
    wx.previewImage({
      urls: urls,
      current: current
    })
  },

  // 如何提升排名
  howToRankUp() {
    wx.showModal({
      title: '如何提升好运值？',
      content: '1. 每日许愿 +10分\n2. 帮助他人祝福 +5分\n3. 分享成功经验 +50分\n4. 发布优质内容 +20分\n5. 获得点赞评论 +2分',
      showCancel: false,
      confirmText: '我知道了'
    })
  },

  // 加载数据方法
  loadWishList() {
    // 加载许愿列表
  },

  loadThanksList() {
    // 加载还愿列表
  },

  loadCircleList() {
    // 加载交流圈列表
  },

  loadRankList() {
    // 加载排行榜
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: '来好运星球许愿吧，一起为求职加油！',
      path: '/pages/community/community',
      imageUrl: '' // 移除图片引用，使用默认分享图
    }
  },

  onShareTimeline() {
    return {
      title: '好运星球 - 求职者的许愿池',
      imageUrl: '' // 移除图片引用，使用默认分享图
    }
  }
})