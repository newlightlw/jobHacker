const app = getApp()
const aiAPI = require('../../utils/ai-api')

Page({
  data: {
    // 消息ID计数器
    messageIdCounter: 0,
    
    // AI状态
    aiStatus: 'online', // online, busy, offline
    aiStatusText: '在线中，随时为你服务',
    
    // 快捷功能
    quickActions: [
      {
        id: 1,
        icon: '💭',
        title: '情绪陪伴',
        description: '分享你的心情',
        active: false
      },
      {
        id: 2,
        icon: '💼',
        title: '求职建议',
        description: '获取职场贴士',
        active: false
      },
      {
        id: 3,
        icon: '🎮',
        title: '趣味互动',
        description: '轻松小游戏',
        active: false
      },
      {
        id: 4,
        icon: '📈',
        title: '面试指导',
        description: '模拟面试练习',
        active: false
      }
    ],
    
    // 消息列表
    messages: [],
    
    // 是否显示欢迎消息
    showWelcome: true,
    
    // 欢迎建议
    welcomeSuggestions: [
      '我今天心情有点低落',
      '帮我分析一下简历',
      '来个小游戏放松一下',
      '明天有面试，好紧张'
    ],
    
    // 输入相关
    inputText: '',
    isAiTyping: false,
    
    // 表情选择器
    showEmojiPicker: false,
    emojiList: [
      '😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣',
      '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰',
      '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜',
      '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏',
      '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣',
      '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠',
      '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨'
    ],
    
    // 设置相关
    showSettings: false,
    personalityOptions: ['温柔体贴', '活泼开朗', '理性专业', '幽默风趣'],
    personalityIndex: 0,
    replySpeed: 3,
    enableNotification: true,
    
    // 用户信息
    userInfo: {},
    
    // 语音功能相关
    isVoiceMode: false,
    isRecording: false,
    isCancelMode: false,
    voiceButtonText: '按住说话',
    recordingTime: 0,
    recordingTip: '上滑取消 · 松开发送',
    volumeLevel: 0,
    voiceWaves: [20, 40, 60, 80, 40, 20, 60, 30, 70, 50],
    realtimeText: '', // 实时转写文字
    
    // 语音相关管理器
    recorderManager: null,
    innerAudioContext: null,
    recognizeManager: null,
    
    // 录音相关状态
    recordStartY: 0,
    recordingTimer: null,
    volumeTimer: null,
    recognizeTimer: null // 语音识别超时定时器
  },

  onLoad() {
    this.initUserInfo()
    this.initAI()
    this.initVoiceManagers()
  },

  // 生成唯一消息ID
  generateMessageId() {
    this.setData({
      messageIdCounter: this.data.messageIdCounter + 1
    })
    return `msg_${Date.now()}_${this.data.messageIdCounter}`
  },

  onShow() {
    this.scrollToBottom()
  },

  // 初始化用户信息
  initUserInfo() {
    const userInfo = app.globalData.userInfo || {}
    this.setData({ userInfo })
  },

  // 初始化AI
  initAI() {
    // AI静默初始化，不显示系统消息，保持欢迎页面
  },

  // 初始化语音管理器
  initVoiceManagers() {
    // 初始化录音管理器
    this.data.recorderManager = wx.getRecorderManager()
    this.data.innerAudioContext = wx.createInnerAudioContext()
    
    // 初始化微信同声传译插件
    try {
      const plugin = requirePlugin("WechatSI")
      this.data.recognizeManager = plugin.getRecordRecognitionManager()
      
      // 语音识别事件监听
      this.data.recognizeManager.onRecognize = (res) => {
        console.log('实时识别结果:', res.result)
        this.updateRealtimeText(res.result)
      }
      
      this.data.recognizeManager.onStop = (res) => {
        console.log('识别结束:', res)
        this.handleVoiceRecognitionComplete(res)
      }
      
      this.data.recognizeManager.onStart = (res) => {
        console.log('开始语音识别:', res)
      }
      
      this.data.recognizeManager.onError = (res) => {
        console.error('语音识别错误:', res)
        this.handleVoiceRecognitionError(res)
      }
      
      console.log('微信同声传译插件初始化成功')
    } catch (error) {
      console.error('微信同声传译插件初始化失败:', error)
      this.data.recognizeManager = null
    }
    
    // 录音事件监听（保留原有功能作为备用）
    this.data.recorderManager.onStart(() => {
      console.log('录音开始')
    })
    
    this.data.recorderManager.onStop((res) => {
      console.log('录音结束', res)
      if (!this.data.isCancelMode && res.tempFilePath) {
        this.handleVoiceRecordComplete(res)
      }
    })
    
    this.data.recorderManager.onError((err) => {
      console.error('录音错误', err)
      wx.showToast({
        title: '录音失败',
        icon: 'none'
      })
      this.resetVoiceState()
    })
  },

  // 快捷功能点击
  onQuickActionTap(e) {
    const action = e.currentTarget.dataset.action
    
    // 更新激活状态
    const quickActions = this.data.quickActions.map(item => ({
      ...item,
      active: item.id === action.id
    }))
    
    this.setData({ quickActions })
    
    // 根据功能类型处理
    switch (action.id) {
      case 1: // 情绪陪伴
        this.startEmotionSupport()
        break
      case 2: // 求职建议
        this.startJobAdvice()
        break
      case 3: // 趣味互动
        this.startInteractiveGame()
        break
      case 4: // 面试指导
        this.startInterviewGuide()
        break
    }
  },

  // 开始情绪陪伴
  startEmotionSupport() {
    this.addAIMessage(
      '我注意到你想要情绪陪伴，很高兴能陪伴你。请告诉我你现在的心情如何？',
      {
        type: 'emotion',
        emotions: [
          { name: '开心', score: 20, level: 'low' },
          { name: '焦虑', score: 60, level: 'medium' },
          { name: '期待', score: 80, level: 'high' }
        ]
      }
    )
  },

  // 开始求职建议
  startJobAdvice() {
    this.addAIMessage(
      '我来为你提供一些求职建议！',
      {
        type: 'advice',
        tips: [
          '保持积极的心态，相信自己的能力',
          '充分准备，了解目标公司和职位',
          '展现真实的自己，诚实回答问题',
          '准备一些有深度的问题来提问面试官'
        ]
      }
    )
  },

  // 开始趣味互动
  startInteractiveGame() {
    this.addAIMessage(
      '来玩个小游戏放松一下吧！',
      {
        type: 'game',
        gameId: 'word-association',
        title: '词语联想游戏',
        options: ['开始游戏', '换个游戏', '不玩了']
      }
    )
  },

  // 开始面试指导
  startInterviewGuide() {
    this.addAIMessage('我可以帮你进行模拟面试练习，你想练习哪个方面？', {
      type: 'game',
      gameId: 'interview-practice',
      title: '面试练习选择',
      options: ['自我介绍', '技术问题', '行为面试', '压力面试']
    })
  },

  // 建议点击
  onSuggestionTap(e) {
    const text = e.currentTarget.dataset.text
    this.setData({ inputText: text })
    // 点击建议时立即隐藏欢迎页面
    this.setData({ showWelcome: false })
    this.sendMessage(text)
  },

  // 游戏选项点击
  onGameOptionTap(e) {
    const option = e.currentTarget.dataset.option
    const gameId = e.currentTarget.dataset.game
    
    this.addUserMessage(option)
    this.handleGameResponse(gameId, option)
  },

  // 处理游戏回应
  handleGameResponse(gameId, option) {
    switch (gameId) {
      case 'word-association':
        if (option === '开始游戏') {
          this.addAIMessage('太好了！我说一个词，你说出第一个想到的词。准备好了吗？\n\n我的词是："阳光"')
        } else if (option === '换个游戏') {
          this.addAIMessage('那我们来玩猜谜语吧！\n\n谜题：什么东西越洗越脏？')
        } else {
          this.addAIMessage('好的，那我们聊点别的吧！有什么想分享的吗？')
        }
        break
      case 'interview-practice':
        this.startInterviewPractice(option)
        break
    }
  },

  // 开始面试练习
  startInterviewPractice(type) {
    const questions = {
      '自我介绍': '请用1-2分钟的时间介绍一下你自己，包括你的背景、技能和求职目标。',
      '技术问题': '请解释一下你最熟悉的编程语言的特点，以及你在项目中是如何使用它的？',
      '行为面试': '请描述一次你在团队中遇到冲突的经历，你是如何处理的？',
      '压力面试': '如果我告诉你，你的简历看起来并不符合我们的要求，你会如何回应？'
    }
    
    this.addAIMessage(`好的，我们来练习${type}。\n\n${questions[type]}\n\n请认真回答，我会给你反馈。`)
  },

  // 输入变化
  onInputChange(e) {
    this.setData({
      inputText: e.detail.value
    })
  },

  // 发送消息
  onSendMessage() {
    const text = this.data.inputText.trim()
    if (!text) return
    
    // 发送消息时立即隐藏欢迎页面
    this.setData({ showWelcome: false })
    this.sendMessage(text)
    this.setData({ inputText: '' })
  },

  // 发送消息逻辑
  sendMessage(text) {
    // 添加用户消息
    this.addUserMessage(text)
    
    // 显示AI正在输入
    this.setData({ isAiTyping: true })
    
    // 模拟AI回复延迟
    const delay = (6 - this.data.replySpeed) * 500 + 1000
    
    setTimeout(() => {
      this.setData({ isAiTyping: false })
      this.generateAIResponse(text)
    }, delay)
  },

  // 生成AI回复
  async generateAIResponse(userText) {
    this.setData({
      isAiTyping: true
    })

    try {
      // 根据当前激活的功能类型选择不同的AI服务
      const activeAction = this.data.quickActions.find(action => action.active)
      let response
      
      if (activeAction) {
        switch (activeAction.id) {
          case 1: // 情绪陪伴
            response = await aiAPI.getEmotionSupport(userText)
            break
          case 2: // 求职建议
            response = await aiAPI.getJobAdvice(userText)
            break
          case 3: // 趣味互动
            response = await aiAPI.getInteractiveResponse(userText)
            break
          case 4: // 面试指导
            response = await aiAPI.getInterviewGuidance(userText)
            break
          default:
            response = await aiAPI.getChatResponse(userText)
        }
      } else {
        // 默认聊天模式
        response = await aiAPI.getChatResponse(userText)
      }

      // 添加AI回复消息
      this.addAIMessage(response.content, response.extra)
      
    } catch (error) {
      console.error('AI回复生成失败:', error)
      
      // 显示错误提示或降级到本地回复
      const fallbackResponse = this.getFallbackResponse(userText)
      this.addAIMessage(fallbackResponse)
      
      // 可选：显示错误提示
      wx.showToast({
        title: 'AI服务暂时不可用',
        icon: 'none',
        duration: 2000
      })
    } finally {
      this.setData({
        isAiTyping: false
      })
    }
  },

  // 降级回复函数（当AI API不可用时使用）
  getFallbackResponse(userText) {
    const responses = {
      greeting: ['你好！很高兴见到你！', '嗨！有什么可以帮助你的吗？', '你好呀！今天过得怎么样？'],
      emotion: ['我理解你的感受，有什么想聊的吗？', '情绪起伏是很正常的，我在这里陪伴你', '告诉我更多，我会认真倾听'],
      job: ['求职确实不容易，但你一定可以的！', '每一次面试都是成长的机会', '相信自己，机会总会来的'],
      interview: ['面试紧张很正常，深呼吸放松一下', '准备充分就是最好的自信来源', '记住展现真实的自己就好'],
      default: ['我明白了，还有什么想聊的吗？', '这很有趣，继续说说吧', '我在认真听，请继续']
    }

    const text = userText.toLowerCase()
    
    if (text.includes('你好') || text.includes('hi') || text.includes('hello')) {
      return this.getRandomResponse(responses.greeting)
    } else if (text.includes('心情') || text.includes('情绪') || text.includes('难过') || text.includes('开心')) {
      return this.getRandomResponse(responses.emotion)
    } else if (text.includes('工作') || text.includes('求职') || text.includes('简历') || text.includes('职业')) {
      return this.getRandomResponse(responses.job)
    } else if (text.includes('面试') || text.includes('紧张') || text.includes('担心')) {
      return this.getRandomResponse(responses.interview)
    } else {
      return this.getRandomResponse(responses.default)
    }
  },

  // 获取随机回复
  getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)]
  },

  // 添加用户消息
  addUserMessage(content) {
    const message = {
      id: this.generateMessageId(),
      type: 'user',
      content,
      time: this.formatTime(new Date())
    }
    
    this.setData({
      messages: [...this.data.messages, message]
    })
    
    this.scrollToBottom()
  },

  // 添加AI消息
  addAIMessage(content, extra = null) {
    const message = {
      id: this.generateMessageId(),
      type: 'ai',
      content,
      time: this.formatTime(new Date()),
      extra
    }
    
    this.setData({
      messages: [...this.data.messages, message]
    })
    
    this.scrollToBottom()
  },

  // 添加系统消息
  addSystemMessage(content) {
    const message = {
      id: this.generateMessageId(),
      type: 'system',
      content,
      time: this.formatTime(new Date())
    }
    
    this.setData({
      messages: [...this.data.messages, message]
    })
    
    this.scrollToBottom()
  },

  // 滚动到底部
  scrollToBottom() {
    // 由于使用了CSS的overflow-y: auto和scroll-behavior: smooth
    // 新消息会自动滚动到底部，无需手动控制
  },

  // 格式化时间
  formatTime(date) {
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  },

  // 语音输入
  // 切换到语音输入模式
  onVoiceInputTap() {
    this.setData({
      isVoiceMode: true
    })
  },
  
  // 切换到文字输入模式
  onSwitchToText() {
    this.setData({
      isVoiceMode: false
    })
  },
  
  // 语音录制开始
  onVoiceStart(e) {
    console.log('onVoiceStart触发', 'isRecording:', this.data.isRecording)
    
    if (this.data.isRecording) {
      console.log('已在录音状态，忽略开始事件')
      return
    }
    
    console.log('开始录音')
    this.data.recordStartY = e.touches[0].clientY
    
    // 请求录音权限
    wx.getSetting({
      success: (res) => {
        if (!res.authSetting['scope.record']) {
          wx.authorize({
            scope: 'scope.record',
            success: () => {
              // 添加小延迟防止快速点击
              setTimeout(() => {
                if (!this.data.isRecording) {
                  this.startRecording()
                }
              }, 50)
            },
            fail: () => {
              wx.showModal({
                title: '需要录音权限',
                content: '请在设置中开启录音权限',
                showCancel: false
              })
            }
          })
        } else {
          // 添加小延迟防止快速点击
          setTimeout(() => {
            if (!this.data.isRecording) {
              this.startRecording()
            }
          }, 50)
        }
      }
    })
  },
  
  // 语音录制移动
  onVoiceMove(e) {
    if (!this.data.isRecording) return
    
    const currentY = e.touches[0].clientY
    const deltaY = this.data.recordStartY - currentY
    
    // 上滑超过100px进入取消模式
    const shouldCancel = deltaY > 100
    
    if (shouldCancel !== this.data.isCancelMode) {
      this.setData({
        isCancelMode: shouldCancel,
        voiceButtonText: shouldCancel ? '松开取消' : '松开发送',
        recordingTip: shouldCancel ? '松开手指，取消发送' : '上滑取消发送'
      })
      
      // 震动反馈
      if (shouldCancel) {
        wx.vibrateShort()
      }
    }
  },
  
  // 语音录制结束
  onVoiceEnd(e) {
    console.log('onVoiceEnd触发', 'isRecording:', this.data.isRecording, 'isCancelMode:', this.data.isCancelMode)
    
    if (!this.data.isRecording) {
      console.log('当前未在录音状态，忽略结束事件')
      return
    }
    
    console.log('结束录音', this.data.isCancelMode)
    this.stopRecording()
  },
  
  // 语音录制取消
  onVoiceCancel(e) {
    if (!this.data.isRecording) return
    
    console.log('取消录音')
    this.setData({ isCancelMode: true })
    this.stopRecording()
  },

  // 表情选择
  onEmojiTap() {
    this.setData({
      showEmojiPicker: true
    })
  },

  // 选择表情
  onEmojiSelect(e) {
    const emoji = e.currentTarget.dataset.emoji
    const inputText = this.data.inputText + emoji
    
    this.setData({
      inputText,
      showEmojiPicker: false
    })
  },

  // 关闭表情选择器
  closeEmojiPicker() {
    this.setData({
      showEmojiPicker: false
    })
  },

  // 设置点击
  onSettingsTap() {
    this.setData({
      showSettings: true
    })
  },

  // 历史记录点击
  onHistoryTap() {
    wx.navigateTo({
      url: '/pages/chat-history/chat-history'
    })
  },

  // 关闭设置
  closeSettings() {
    this.setData({
      showSettings: false
    })
  },

  // AI性格改变
  onPersonalityChange(e) {
    const personalityIndex = e.detail.value
    this.setData({ personalityIndex })
    
    const personality = this.data.personalityOptions[personalityIndex]
    this.addSystemMessage(`AI性格已切换为：${personality}`)
  },

  // 回复速度改变
  onReplySpeedChange(e) {
    this.setData({
      replySpeed: e.detail.value
    })
  },

  // 通知设置改变
  onNotificationChange(e) {
    this.setData({
      enableNotification: e.detail.value
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },
  
  // 开始录音
  startRecording() {
    console.log('startRecording调用，当前isRecording:', this.data.isRecording)
    
    if (this.data.isRecording) {
      console.log('已在录音状态，跳过重复开始')
      return
    }
    
    this.setData({
      isRecording: true,
      isCancelMode: false,
      voiceButtonText: '松开即发送',
      recordingTime: 0,
      recordingTip: '上滑取消 · 松开发送',
      volumeLevel: 0,
      realtimeText: ''
    })
    
    console.log('录音状态设置完成，isRecording:', true)
    
    // 优先使用微信同声传译插件进行语音识别
    if (this.data.recognizeManager) {
      try {
        this.data.recognizeManager.start({
          duration: 60000,
          lang: 'zh_CN'
        })
        console.log('使用微信同声传译插件开始录音识别')
      } catch (error) {
        console.error('微信同声传译插件启动失败，降级到普通录音:', error)
        this.startNormalRecording()
      }
    } else {
      // 降级到普通录音
      this.startNormalRecording()
    }
    
    // 开始计时
    this.startRecordingTimer()
    // 开始音量监测
    this.startVolumeMonitor()
  },
  
  // 普通录音模式
  startNormalRecording() {
    this.data.recorderManager.start({
      duration: 60000, // 最长60秒
      sampleRate: 44100,
      numberOfChannels: 1,
      encodeBitRate: 192000,
      format: 'mp3'
    })
    console.log('使用普通录音模式')
  },
  
  // 停止录音
  stopRecording() {
    console.log('stopRecording调用')
    
    // 停止微信同声传译插件录音识别
    if (this.data.recognizeManager) {
      try {
        this.data.recognizeManager.stop()
        console.log('停止微信同声传译插件录音识别')
      } catch (error) {
        console.error('停止微信同声传译插件失败:', error)
      }
    }
    
    // 停止普通录音
    if (this.data.recorderManager) {
      this.data.recorderManager.stop()
    }
    
    this.clearTimers()
    this.resetVoiceState()
    
    console.log('录音状态已重置')
  },
  
  // 重置语音状态
  resetVoiceState() {
    console.log('resetVoiceState调用，重置录音状态')
    
    this.setData({
      isRecording: false,
      isCancelMode: false,
      voiceButtonText: '按住说话',
      recordingTime: 0,
      recordingTip: '上滑取消 · 松开发送',
      volumeLevel: 0,
      realtimeText: '' // 清空实时转写文字
    })
    
    console.log('语音状态重置完成，isRecording:', false)
  },

  // 更新实时转写文字
  updateRealtimeText(text) {
    this.setData({
      realtimeText: text
    })
  },

  // 处理语音识别完成
  handleVoiceRecognitionComplete(res) {
    console.log('语音识别完成:', res)
    
    if (res.result) {
      // 只发送一条语音消息（包含转写文字）
      if (res.tempFilePath) {
        this.addVoiceMessage(res.tempFilePath, res.result)
      } else {
        // 如果没有语音文件，创建一个虚拟的语音消息
        this.addVoiceMessage({ filePath: '', duration: 0 }, res.result)
      }
      
      // 发送给AI的是转写的文字内容
      this.generateAIResponse(res.result)
    }
    
    this.resetVoiceState()
  },

  // 处理语音识别错误
  handleVoiceRecognitionError(res) {
    console.error('语音识别错误:', res)
    
    let errorMsg = '语音识别失败'
    if (res.errCode) {
      switch (res.errCode) {
        case 10001:
          errorMsg = '网络错误，请检查网络连接'
          break
        case 10002:
          errorMsg = '录音时间过短'
          break
        case 10003:
          errorMsg = '录音时间过长'
          break
        case 10004:
          errorMsg = '无效的语音文件'
          break
        case 10005:
          errorMsg = '语音识别服务暂不可用'
          break
        default:
          errorMsg = `语音识别失败 (${res.errCode})`
      }
    }
    
    wx.showToast({
      title: errorMsg,
      icon: 'none',
      duration: 2000
    })
    
    this.resetVoiceState()
  },
  
  // 开始录音计时
  startRecordingTimer() {
    this.data.recordingTimer = setInterval(() => {
      this.setData({
        recordingTime: this.data.recordingTime + 1
      })
    }, 1000)
  },
  
  // 开始音量监测
  startVolumeMonitor() {
    this.data.volumeTimer = setInterval(() => {
      // 模拟音量变化
      const volume = Math.random() * 100
      this.setData({
        volumeLevel: volume
      })
      
      // 更新波形动画
      const waves = this.data.voiceWaves.map(() => Math.random() * 80 + 20)
      this.setData({
        voiceWaves: waves
      })
    }, 100)
  },
  
  // 清除定时器
  clearTimers() {
    if (this.data.recordingTimer) {
      clearInterval(this.data.recordingTimer)
      this.data.recordingTimer = null
    }
    if (this.data.volumeTimer) {
      clearInterval(this.data.volumeTimer)
      this.data.volumeTimer = null
    }
  },
  
  // 处理录音完成
  handleVoiceRecordComplete(res) {
    const { tempFilePath, duration } = res
    
    // 录音时间太短
    if (duration < 1000) {
      wx.showToast({
        title: '录音时间太短',
        icon: 'none'
      })
      return
    }
    
    // 显示发送成功提示
    wx.showToast({
      title: '语音已发送',
      icon: 'success',
      duration: 1000
    })
    
    // 添加语音消息（普通录音模式，没有转写文字）
    this.addVoiceMessage({
      filePath: tempFilePath,
      duration: Math.ceil(duration / 1000)
    })
    
    // 生成AI回复（普通录音模式使用默认提示）
    this.generateAIResponse('[用户发送了一条语音消息]')
  },
  
  // 添加语音消息（支持语音+文字组合）
  addVoiceMessage(voiceData, transcriptText = '') {
    const message = {
      id: this.generateMessageId(),
      type: 'user',
      isVoice: true,
      content: transcriptText || '[语音消息]',
      filePath: voiceData.filePath || voiceData,
      duration: voiceData.duration || 0,
      time: this.formatTime(new Date()),
      isPlaying: false,
      voiceText: transcriptText,
      hasTranscript: !!transcriptText
    }
    
    this.setData({
      messages: [...this.data.messages, message],
      showWelcome: false
    })
    
    this.scrollToBottom()
    
    // 注意：不在这里调用generateAIResponse，由调用方决定是否需要生成AI回复
  },
  
  // 语音播放
  onVoicePlay(e) {
    const messageId = e.currentTarget.dataset.messageId
    const message = this.data.messages.find(msg => msg.id === messageId)
    
    if (!message || !message.isVoice) return
    
    if (message.isPlaying) {
      // 停止播放
      this.data.innerAudioContext.stop()
      this.updateMessagePlayState(messageId, false)
    } else {
      // 开始播放
      this.data.innerAudioContext.src = message.filePath
      this.data.innerAudioContext.play()
      this.updateMessagePlayState(messageId, true)
      
      // 播放结束事件
      this.data.innerAudioContext.onEnded(() => {
        this.updateMessagePlayState(messageId, false)
      })
      
      this.data.innerAudioContext.onError((err) => {
        console.error('音频播放错误', err)
        this.updateMessagePlayState(messageId, false)
        wx.showToast({
          title: '播放失败',
          icon: 'none'
        })
      })
    }
  },
  
  // 更新消息播放状态
  updateMessagePlayState(messageId, isPlaying) {
    const messages = this.data.messages.map(msg => {
      if (msg.id === messageId) {
        return { ...msg, isPlaying }
      }
      return msg
    })
    
    this.setData({ messages })
  },
  
  // 语音转文字
  onVoiceToText(e) {
    const messageId = e.currentTarget.dataset.messageId
    const message = this.data.messages.find(msg => msg.id === messageId)
    
    if (!message || !message.isVoice || message.voiceText) return
    
    // 语音转文字功能需要后端支持
    wx.showModal({
      title: '功能说明',
      content: '语音转文字功能需要后端服务支持，当前版本暂不可用。您可以直接播放语音消息。',
      showCancel: false,
      confirmText: '我知道了'
    })
  },
  
  // 语音转文字相关方法已移除
  // 当前版本不支持语音转文字功能，需要后端服务支持
})