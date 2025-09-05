// API配置文件
const API_CONFIG = {
  // 阿里百炼配置
  ALI_AI: {
    // 用户需要在这里填入自己的API Key
    API_KEY: 'YOUR_API_KEY_HERE',
    BASE_URL: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
    MODELS: {
      TURBO: 'qwen-turbo',    // 快速响应
      PLUS: 'qwen-plus',      // 平衡性能
      MAX: 'qwen-max'         // 最佳效果
    }
  },
  
  // 请求配置
  REQUEST: {
    TIMEOUT: 30000,           // 30秒超时
    MAX_RETRIES: 3,           // 最大重试次数
    RETRY_DELAY: 1000         // 重试延迟
  },
  
  // 数据存储配置
  STORAGE: {
    KEY_PREFIX: 'jobHacker_',
    MAX_CHAT_HISTORY: 100,    // 最大聊天记录数
    MAX_WISHES: 500,          // 最大许愿数
    CACHE_DURATION: 24 * 60 * 60 * 1000  // 缓存24小时
  }
};

export default API_CONFIG;