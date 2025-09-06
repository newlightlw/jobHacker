const app = getApp()
const storage = require('../../../utils/storage')

Page({
  data: {
    // 面试统计数据
    interviewStats: {
      total: 0,
      success: 0,
      avgMood: '😊'
    },
    
    // 面试记录列表
    interviewList: [],
    
    // 弹窗控制
    showModal: false,
    editingInterview: null,
    
    // 表单数据
    formData: {
      company: '',
      position: '',
      date: '',
      mood: 'happy',
      result: 'pending',
      summary: ''
    },
    
    // 心情选项
    moodOptions: [
      { value: 'excited', emoji: '🤩', name: '兴奋' },
      { value: 'confident', emoji: '😎', name: '自信' },
      { value: 'happy', emoji: '😊', name: '开心' },
      { value: 'calm', emoji: '😌', name: '平静' },
      { value: 'nervous', emoji: '😰', name: '紧张' },
      { value: 'worried', emoji: '😟', name: '担心' }
    ],
    
    // 结果选项
    resultOptions: [
      { value: 'success', name: '通过' },
      { value: 'failed', name: '未通过' },
      { value: 'pending', name: '等待结果' },
      { value: 'cancelled', name: '已取消' }
    ]
  },

  onLoad() {
    this.loadInterviewData()
  },

  onShow() {
    this.loadInterviewData()
  },

  // 加载面试数据
  loadInterviewData() {
    let interviewList = storage.getInterviewRecords() || []
    
    // 如果没有数据，添加一些示例数据
    if (interviewList.length === 0) {
      const sampleData = [
        {
          id: '1',
          company: '腾讯科技',
          position: '前端开发工程师',
          date: '2024-01-15',
          originalDate: '2024-01-15',
          mood: 'confident',
          result: 'success',
          summary: '面试官很友善，技术问题回答得不错，对公司文化很认同。',
          createTime: '2024-01-15T10:00:00.000Z',
          updateTime: '2024-01-15T10:00:00.000Z'
        },
        {
          id: '2',
          company: '字节跳动',
          position: 'Web前端开发',
          date: '2024-01-10',
          originalDate: '2024-01-10',
          mood: 'nervous',
          result: 'pending',
          summary: '算法题有点难，但基础知识掌握还可以，等待HR通知。',
          createTime: '2024-01-10T14:30:00.000Z',
          updateTime: '2024-01-10T14:30:00.000Z'
        },
        {
          id: '3',
          company: '阿里巴巴',
          position: '前端开发专家',
          date: '2024-01-05',
          originalDate: '2024-01-05',
          mood: 'excited',
          result: 'failed',
          summary: '虽然没通过，但学到了很多，面试官给了很好的建议。',
          createTime: '2024-01-05T09:15:00.000Z',
          updateTime: '2024-01-05T09:15:00.000Z'
        }
      ]
      
      // 保存示例数据
      sampleData.forEach(item => {
        storage.addInterviewRecord(item)
      })
      
      interviewList = sampleData
    }
    
    // 按日期倒序排列
    interviewList.sort((a, b) => new Date(b.date) - new Date(a.date))
    
    // 处理显示数据
    const processedList = interviewList.map(item => {
      const moodOption = this.data.moodOptions.find(m => m.value === item.mood)
      const resultOption = this.data.resultOptions.find(r => r.value === item.result)
      
      return {
        ...item,
        moodEmoji: moodOption ? moodOption.emoji : '😊',
        moodText: moodOption ? moodOption.name : '开心',
        resultText: resultOption ? resultOption.name : '等待结果',
        date: this.formatDate(item.date)
      }
    })
    
    // 计算统计数据
    const stats = this.calculateStats(interviewList)
    
    this.setData({
      interviewList: processedList,
      interviewStats: stats
    })
  },

  // 计算统计数据
  calculateStats(list) {
    const total = list.length
    const success = list.filter(item => item.result === 'success').length
    
    // 计算平均心情
    const moodScores = {
      'excited': 5,
      'confident': 4,
      'happy': 4,
      'calm': 3,
      'nervous': 2,
      'worried': 1
    }
    
    let avgMoodScore = 3
    if (total > 0) {
      const totalScore = list.reduce((sum, item) => {
        return sum + (moodScores[item.mood] || 3)
      }, 0)
      avgMoodScore = Math.round(totalScore / total)
    }
    
    const avgMoodEmoji = avgMoodScore >= 4 ? '😊' : avgMoodScore >= 3 ? '😌' : '😟'
    
    return {
      total,
      success,
      avgMood: avgMoodEmoji
    }
  },

  // 格式化日期
  formatDate(dateStr) {
    const date = new Date(dateStr)
    const now = new Date()
    const diffTime = now - date
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) {
      return '今天'
    } else if (diffDays === 1) {
      return '昨天'
    } else if (diffDays < 7) {
      return `${diffDays}天前`
    } else {
      return `${date.getMonth() + 1}月${date.getDate()}日`
    }
  },

  // 添加面试记录
  addInterview() {
    this.setData({
      showModal: true,
      editingInterview: null,
      formData: {
        company: '',
        position: '',
        date: '',
        mood: 'happy',
        result: 'pending',
        summary: ''
      }
    })
  },

  // 查看面试详情
  viewInterview(e) {
    const interview = e.currentTarget.dataset.interview
    this.setData({
      showModal: true,
      editingInterview: interview,
      formData: {
        company: interview.company,
        position: interview.position,
        date: interview.originalDate || interview.date,
        mood: interview.mood,
        result: interview.result,
        summary: interview.summary || ''
      }
    })
  },

  // 关闭弹窗
  closeModal() {
    this.setData({
      showModal: false,
      editingInterview: null
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止点击弹窗内容时关闭弹窗
  },

  // 表单输入处理
  onCompanyInput(e) {
    this.setData({
      'formData.company': e.detail.value
    })
  },

  onPositionInput(e) {
    this.setData({
      'formData.position': e.detail.value
    })
  },

  onDateChange(e) {
    this.setData({
      'formData.date': e.detail.value
    })
  },

  onSummaryInput(e) {
    this.setData({
      'formData.summary': e.detail.value
    })
  },

  // 选择心情
  selectMood(e) {
    const mood = e.currentTarget.dataset.mood
    this.setData({
      'formData.mood': mood
    })
  },

  // 选择结果
  selectResult(e) {
    const result = e.currentTarget.dataset.result
    this.setData({
      'formData.result': result
    })
  },

  // 保存面试记录
  saveInterview() {
    const { formData, editingInterview } = this.data
    
    // 表单验证
    if (!formData.company.trim()) {
      wx.showToast({
        title: '请输入公司名称',
        icon: 'none'
      })
      return
    }
    
    if (!formData.position.trim()) {
      wx.showToast({
        title: '请输入职位名称',
        icon: 'none'
      })
      return
    }
    
    if (!formData.date) {
      wx.showToast({
        title: '请选择面试日期',
        icon: 'none'
      })
      return
    }
    
    const interviewData = {
      id: editingInterview ? editingInterview.id : Date.now(),
      company: formData.company.trim(),
      position: formData.position.trim(),
      date: formData.date,
      originalDate: formData.date, // 保存原始日期用于编辑
      mood: formData.mood,
      result: formData.result,
      summary: formData.summary.trim(),
      createTime: editingInterview ? editingInterview.createTime : new Date().toISOString(),
      updateTime: new Date().toISOString()
    }
    
    // 保存数据
    if (editingInterview) {
      storage.updateInterviewRecord(interviewData)
      wx.showToast({
        title: '更新成功',
        icon: 'success'
      })
    } else {
      storage.addInterviewRecord(interviewData)
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      })
    }
    
    // 关闭弹窗并刷新数据
    this.closeModal()
    this.loadInterviewData()
  },

  // 删除面试记录
  deleteInterview() {
    const { editingInterview } = this.data
    
    if (!editingInterview) return
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条面试记录吗？',
      success: (res) => {
        if (res.confirm) {
          storage.deleteInterviewRecord(editingInterview.id)
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
          this.closeModal()
          this.loadInterviewData()
        }
      }
    })
  },

  // 分享功能
  onShareAppMessage() {
    const { interviewStats } = this.data
    return {
      title: `我已经参加了${interviewStats.total}场面试，继续加油！`,
      path: '/pages/index/index'
    }
  }
})