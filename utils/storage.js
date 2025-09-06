// 本地数据存储工具类
class StorageManager {
  constructor() {
    this.storageKey = 'jobHacker_data';
  }

  // 获取所有数据
  getAllData() {
    try {
      const data = wx.getStorageSync(this.storageKey);
      return data || this.getDefaultData();
    } catch (error) {
      console.error('获取数据失败:', error);
      return this.getDefaultData();
    }
  }

  // 保存数据
  saveData(data) {
    try {
      wx.setStorageSync(this.storageKey, data);
      return true;
    } catch (error) {
      console.error('保存数据失败:', error);
      return false;
    }
  }

  // 获取用户信息
  getUserInfo() {
    const data = this.getAllData();
    return data.userInfo || {};
  }

  // 保存用户信息
  saveUserInfo(userInfo) {
    const data = this.getAllData();
    data.userInfo = { ...data.userInfo, ...userInfo };
    return this.saveData(data);
  }

  // 获取许愿数据
  getWishes() {
    const data = this.getAllData();
    return data.wishes || [];
  }

  // 添加许愿
  addWish(wish) {
    const data = this.getAllData();
    if (!data.wishes) data.wishes = [];
    
    const newWish = {
      id: Date.now().toString(),
      content: wish.content,
      category: wish.category || '求职',
      createTime: new Date().toISOString(),
      status: 'pending', // pending, fulfilled
      likes: 0,
      comments: []
    };
    
    data.wishes.unshift(newWish);
    this.saveData(data);
    return newWish;
  }

  // 获取还愿数据
  getGratitudes() {
    const data = this.getAllData();
    return data.gratitudes || [];
  }

  // 添加还愿
  addGratitude(gratitude) {
    const data = this.getAllData();
    if (!data.gratitudes) data.gratitudes = [];
    
    const newGratitude = {
      id: Date.now().toString(),
      content: gratitude.content,
      originalWish: gratitude.originalWish || '',
      createTime: new Date().toISOString(),
      likes: 0,
      comments: []
    };
    
    data.gratitudes.unshift(newGratitude);
    this.saveData(data);
    return newGratitude;
  }

  // 获取聊天记录
  getChatHistory() {
    const data = this.getAllData();
    return data.chatHistory || [];
  }

  // 保存聊天记录
  saveChatMessage(message) {
    const data = this.getAllData();
    if (!data.chatHistory) data.chatHistory = [];
    
    const chatMessage = {
      id: Date.now().toString(),
      content: message.content,
      type: message.type, // user, ai
      timestamp: new Date().toISOString()
    };
    
    data.chatHistory.push(chatMessage);
    
    // 限制聊天记录数量，保留最近100条
    if (data.chatHistory.length > 100) {
      data.chatHistory = data.chatHistory.slice(-100);
    }
    
    this.saveData(data);
    return chatMessage;
  }

  // 获取技能数据
  getSkillsData() {
    const data = this.getAllData();
    return data.skillsData || this.getDefaultSkillsData();
  }

  // 保存技能数据
  saveSkillsData(skillsData) {
    const data = this.getAllData();
    data.skillsData = { ...data.skillsData, ...skillsData };
    return this.saveData(data);
  }

  // 获取学习记录
  getLearningRecords() {
    const data = this.getAllData();
    return data.learningRecords || [];
  }

  // 添加学习记录
  addLearningRecord(record) {
    const data = this.getAllData();
    if (!data.learningRecords) data.learningRecords = [];
    
    const learningRecord = {
      id: Date.now().toString(),
      skillName: record.skillName,
      duration: record.duration, // 学习时长（分钟）
      progress: record.progress, // 进度百分比
      createTime: new Date().toISOString()
    };
    
    data.learningRecords.push(learningRecord);
    this.saveData(data);
    return learningRecord;
  }

  // 获取面试记录
  getInterviewRecords() {
    const data = this.getAllData();
    return data.interviewRecords || [];
  }

  // 添加面试记录
  addInterviewRecord(interview) {
    const data = this.getAllData();
    if (!data.interviewRecords) data.interviewRecords = [];
    
    const newInterview = {
      id: interview.id || Date.now().toString(),
      company: interview.company,
      position: interview.position,
      date: interview.date,
      originalDate: interview.originalDate || interview.date,
      mood: interview.mood,
      result: interview.result,
      summary: interview.summary || '',
      createTime: interview.createTime || new Date().toISOString(),
      updateTime: new Date().toISOString()
    };
    
    data.interviewRecords.push(newInterview);
    this.saveData(data);
    return newInterview;
  }

  // 更新面试记录
  updateInterviewRecord(interview) {
    const data = this.getAllData();
    if (!data.interviewRecords) data.interviewRecords = [];
    
    const index = data.interviewRecords.findIndex(item => item.id === interview.id);
    if (index !== -1) {
      data.interviewRecords[index] = {
        ...data.interviewRecords[index],
        ...interview,
        updateTime: new Date().toISOString()
      };
      this.saveData(data);
      return data.interviewRecords[index];
    }
    return null;
  }

  // 删除面试记录
  deleteInterviewRecord(interviewId) {
    const data = this.getAllData();
    if (!data.interviewRecords) return false;
    
    const index = data.interviewRecords.findIndex(item => item.id === interviewId);
    if (index !== -1) {
      data.interviewRecords.splice(index, 1);
      this.saveData(data);
      return true;
    }
    return false;
  }

  // 获取默认数据结构
  getDefaultData() {
    return {
      userInfo: {},
      wishes: [],
      gratitudes: [],
      chatHistory: [],
      skillsData: this.getDefaultSkillsData(),
      learningRecords: [],
      interviewRecords: [],
      settings: {
        notifications: true,
        theme: 'light'
      }
    };
  }

  // 获取默认技能数据
  getDefaultSkillsData() {
    return {
      skills: {
        '前端开发': 60,
        '后端开发': 40,
        '数据库': 50,
        '项目管理': 30,
        '沟通协作': 70,
        '问题解决': 65
      },
      completedCourses: [],
      currentPath: null,
      totalStudyTime: 0
    };
  }

  // 清空所有数据
  clearAllData() {
    try {
      wx.removeStorageSync(this.storageKey);
      return true;
    } catch (error) {
      console.error('清空数据失败:', error);
      return false;
    }
  }
}

// 导出单例
const storageManager = new StorageManager();
module.exports = storageManager;