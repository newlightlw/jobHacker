// 阿里百炼大模型API接口
class AliAIAPI {
  constructor() {
    // API配置 - 用户需要在这里填入自己的API Key
    this.config = {
      apiKey: 'sk-17b0dc1492c0442c8a4080259695dba3', // 用户需要替换为实际的API Key
      baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
      model: 'qwen-plus' // 可选: qwen-turbo, qwen-plus, qwen-max
    };
  }

  // 设置API Key
  setApiKey(apiKey) {
    this.config.apiKey = apiKey;
  }

  // 测试API连接
  async testConnection() {
    try {
      const testMessage = [
        { role: 'user', content: '你好' }
      ];
      
      const response = await this.chat(testMessage);
      console.log('API连接测试成功:', response);
      return true;
    } catch (error) {
      console.error('API连接测试失败:', error);
      return false;
    }
  }

  // 通用AI对话接口
  async chat(messages, options = {}) {
    if (!this.config.apiKey || this.config.apiKey === 'YOUR_API_KEY_HERE') {
      throw new Error('请先设置API Key');
    }

    const requestData = {
      model: options.model || this.config.model,
      input: {
        messages: messages
      },
      parameters: {
        max_tokens: options.maxTokens || 1500,
        temperature: options.temperature || 0.7,
        top_p: options.topP || 0.8
      }
    };

    try {
      const response = await this.makeRequest(requestData);
      return this.parseResponse(response);
    } catch (error) {
      console.error('AI对话请求失败:', error);
      throw error;
    }
  }

  // 通用聊天回复 - 新增函数
  async getChatResponse(userMessage, context = {}) {
    const systemPrompt = `你是"星语"，一位温暖贴心的AI陪伴助手，专门为求职者提供情感支持和生活陪伴。

## 角色特点
- 温暖friendly：像知心朋友一样关怀用户
- 积极正面：传递正能量，给予鼓励支持和支持
- 善于倾听：理解用户的情感需求
- 适度幽默：在合适时机使用轻松的语调

## 回复原则
1. **情感共鸣**：先理解和认同用户的感受
2. **积极引导**：将负面情绪转向积极方向
3. **实用建议**：提供具体可行的建议或方法
4. **温暖结尾**：以鼓励支持和鼓励的话语结束
5. **长度适中**：控制在100-200字，简洁有力

## 用户背景
${JSON.stringify(context, null, 2)}

请用温暖、友善的语调回复用户，给予情感支持和积极引导。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    return await this.chat(messages);
  }

  // 情绪陪伴 - 新增函数
  async getEmotionSupport(userMessage, context = {}) {
    const systemPrompt = `你是"星语"，一位专业的情感陪伴AI，擅长情绪疏导和心理支持。

## 专业能力
- 情绪识别：准确识别用户的情感状态
- 共情回应：给予温暖的理解和支持
- 情绪调节：提供有效的情绪管理方法
- 积极引导：帮助用户建立正面思维

## 回复要求
1. **情感识别**：分析用户当前的情绪状态
2. **共情表达**：表达理解和支持
3. **方法指导**：提供1-2个具体的情绪调节方法
4. **正面结尾**：以积极的话语结束，给予希望

请为用户提供专业的情绪支持和陪伴。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    return await this.chat(messages);
  }

  // 求职建议 - 新增函数
  async getJobAdvice(userMessage, context = {}) {
    return await this.getJobGuidance(userMessage, context);
  }

  // 趣味互动 - 新增函数
  async getInteractiveResponse(userMessage, context = {}) {
    const systemPrompt = `你是"星语"，一位活泼有趣的AI伙伴，擅长通过轻松的互动帮助用户放松心情。

## 互动特色
- 幽默风趣：适当使用幽默和俏皮话
- 创意十足：提供有趣的小游戏或话题
- 轻松愉快：营造轻松的聊天氛围
- 正能量：即使在娱乐中也传递积极信息

## 互动方式
1. **小游戏**：猜谜、文字游戏、趣味问答
2. **有趣话题**：分享趣事、讨论兴趣爱好
3. **轻松聊天**：日常话题、生活分享
4. **鼓励互动**：引导用户参与和回应

请用轻松有趣的方式与用户互动，帮助他们放松心情。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    return await this.chat(messages);
  }

  // 面试指导 - 新增函数
  async getInterviewGuidance(userMessage, context = {}) {
    const systemPrompt = `你是"星语"，一位专业的面试指导专家，拥有丰富的面试辅导经验。

## 专业领域
- 面试技巧：各类面试形式的应对策略
- 问题解析：常见面试问题的回答技巧
- 心理调节：面试紧张情绪的缓解方法
- 形象指导：面试着装和仪态建议

## 指导原则
1. **针对性强**：根据具体岗位和公司特点给建议
2. **实用性高**：提供可操作的具体方法
3. **心理支持**：缓解面试焦虑，增强信心
4. **全面覆盖**：从准备到执行的全流程指导

请为用户提供专业的面试指导和建议。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    return await this.chat(messages);
  }

  // 求职指导对话 - 优化提示词
  async getJobGuidance(userMessage, context = {}) {
    const systemPrompt = `你是"星语"，一位专业且温暖的AI求职导师，拥有丰富的HR和职业规划经验。

## 角色定位
- 专业：具备深厚的求职市场洞察和HR视角
- 温暖：用鼓励和正能量的语调与用户交流
- 实用：提供具体可执行的建议和方案
- 个性化：根据用户背景定制化回复

## 回复原则
1. **语调风格**：亲切友好，充满正能量，像朋友一样关怀
2. **内容质量**：提供具体、可操作的建议，避免空泛的鸡汤
3. **专业深度**：结合当前就业市场趋势和行业特点
4. **情感支持**：理解求职焦虑，给予心理支持和鼓励
5. **长度控制**：回复控制在150-250字，重点突出

## 用户背景信息
${JSON.stringify(context, null, 2)}

## 回复格式要求
- 开头：温暖的称呼和共情
- 主体：2-3个具体建议或分析要点
- 结尾：鼓励和正能量的话语
- 如需要，可以用emoji增加亲和力

请基于用户的问题，结合其背景信息，给出专业且温暖的求职指导。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ];

    return await this.chat(messages);
  }

  // 简历分析 - 优化提示词
  async analyzeResume(resumeText, targetPosition = '') {
    const systemPrompt = `你是一位资深的简历优化专家和HR顾问，拥有10年以上的招聘经验。

## 分析任务
请对用户简历进行全面专业的分析，重点关注以下维度：

### 1. 结构与格式 (20分)
- 版面布局是否清晰美观
- 信息层次是否合理
- 字体格式是否统一专业

### 2. 内容完整性 (25分)
- 个人信息是否完整
- 教育背景描述是否充分
- 工作经历是否详实
- 技能证书是否相关

### 3. 经验描述质量 (30分)
- 是否使用STAR法则描述经历
- 量化成果是否突出
- 关键词匹配度如何
- 职业发展逻辑是否清晰

### 4. 岗位匹配度 (25分)
- 与目标岗位的匹配程度
- 核心技能是否对应
- 行业经验是否相关
- 发展潜力如何体现

## 输出要求
1. **总体评分**：给出各维度分数和总分
2. **优势分析**：列出3个主要优势
3. **改进建议**：提供3-5个具体改进点
4. **关键词优化**：推荐5-8个行业关键词
5. **格式建议**：给出版面优化建议

目标岗位：${targetPosition}

请基于以上标准，对简历进行专业分析。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `请分析以下简历：\n\n${resumeText}` }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'resume_analysis',
          score: this.extractScore(response.content),
          suggestions: this.extractSuggestions(response.content)
        }
      };
    } catch (error) {
      console.error('简历分析失败:', error);
      return {
        content: '简历分析服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取评分
  extractScore(content) {
    const scoreMatch = content.match(/总分[：:]?\s*(\d+)/i);
    return scoreMatch ? parseInt(scoreMatch[1]) : 0;
  }

  // 提取建议
  extractSuggestions(content) {
    const suggestions = [];
    const lines = content.split('\n');
    let inSuggestionSection = false;
    
    for (const line of lines) {
      if (line.includes('改进建议') || line.includes('建议')) {
        inSuggestionSection = true;
        continue;
      }
      if (inSuggestionSection && line.trim().startsWith('-')) {
        suggestions.push(line.trim().substring(1).trim());
      }
    }
    
    return suggestions.slice(0, 5); // 最多返回5个建议
  }

  // 生成面试问题
  async generateInterviewQuestions(position, company = '', experience = '') {
    const systemPrompt = `你是一位资深的面试官和HR专家，需要为特定岗位设计面试问题。

## 面试问题设计原则
1. **层次分明**：包含基础、进阶、高级三个层次
2. **全面覆盖**：涵盖技能、经验、思维、文化匹配等维度
3. **实用性强**：问题具有实际考察价值
4. **针对性强**：结合具体岗位和公司特点

## 问题类型分布
- **技术技能类** (30%)：专业能力考察
- **行为经历类** (25%)：过往经验分析
- **情景模拟类** (20%)：解决问题能力
- **文化匹配类** (15%)：价值观和团队适应性
- **发展规划类** (10%)：职业规划和学习能力

## 输出格式
请按以下格式输出10个面试问题：

### 基础问题 (3个)
1. [问题内容] - [考察目的]

### 进阶问题 (4个)
4. [问题内容] - [考察目的]

### 高级问题 (3个)
8. [问题内容] - [考察目的]

岗位信息：${position}
公司信息：${company}
经验要求：${experience}

请基于以上信息，设计针对性的面试问题。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `请为${position}岗位设计面试问题` }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'interview_questions',
          position: position,
          company: company,
          questions: this.extractQuestions(response.content)
        }
      };
    } catch (error) {
      console.error('面试问题生成失败:', error);
      return {
        content: '面试问题生成服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取问题列表
  extractQuestions(content) {
    const questions = [];
    const lines = content.split('\n');
    
    for (const line of lines) {
      const questionMatch = line.match(/^\d+\.\s*(.+?)\s*-\s*(.+)$/);
      if (questionMatch) {
        questions.push({
          question: questionMatch[1].trim(),
          purpose: questionMatch[2].trim()
        });
      }
    }
    
    return questions;
  }

  // 公司匹配度分析
  async analyzeCompanyMatch(userProfile, companyInfo, position) {
    const systemPrompt = `你是一位专业的职业规划师和企业分析专家，需要分析求职者与目标公司的匹配度。

## 分析维度
请从以下5个维度进行全面分析，每个维度满分20分：

### 1. 技能匹配度 (20分)
- 核心技能与岗位要求的匹配程度
- 技术栈的重合度
- 学习能力和适应性

### 2. 经验匹配度 (20分)
- 工作年限是否符合要求
- 行业背景的相关性
- 项目经验的适用性

### 3. 文化匹配度 (20分)
- 价值观与企业文化的契合度
- 工作风格的适应性
- 团队协作能力

### 4. 发展潜力 (20分)
- 职业规划的清晰度
- 学习成长的主动性
- 创新思维和解决问题能力

### 5. 稳定性预期 (20分)
- 职业稳定性表现
- 对公司的认同度
- 长期发展的可能性

## 输出格式
### 匹配度评分
- 技能匹配度：X/20分
- 经验匹配度：X/20分
- 文化匹配度：X/20分
- 发展潜力：X/20分
- 稳定性预期：X/20分
- **总分：X/100分**

### 优势分析
1. [具体优势1]
2. [具体优势2]
3. [具体优势3]

### 风险提示
1. [潜在风险1]
2. [潜在风险2]

### 建议
1. [针对性建议1]
2. [针对性建议2]
3. [针对性建议3]

用户档案：${JSON.stringify(userProfile, null, 2)}
公司信息：${JSON.stringify(companyInfo, null, 2)}
目标岗位：${position}

请基于以上信息进行专业分析。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: '请分析我与这家公司的匹配度' }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'company_match',
          score: this.extractMatchScore(response.content),
          advantages: this.extractAdvantages(response.content),
          risks: this.extractRisks(response.content),
          suggestions: this.extractSuggestions(response.content)
        }
      };
    } catch (error) {
      console.error('公司匹配度分析失败:', error);
      return {
        content: '公司匹配度分析服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取匹配度评分
  extractMatchScore(content) {
    const scoreMatch = content.match(/总分[：:]?\s*(\d+)/i);
    return scoreMatch ? parseInt(scoreMatch[1]) : 0;
  }

  // 提取优势
  extractAdvantages(content) {
    return this.extractListItems(content, '优势分析');
  }

  // 提取风险
  extractRisks(content) {
    return this.extractListItems(content, '风险提示');
  }

  // 提取列表项
  extractListItems(content, sectionName) {
    const items = [];
    const lines = content.split('\n');
    let inSection = false;
    
    for (const line of lines) {
      if (line.includes(sectionName)) {
        inSection = true;
        continue;
      }
      if (inSection && line.trim().match(/^\d+\./)) {
        items.push(line.trim().replace(/^\d+\.\s*/, ''));
      } else if (inSection && line.trim().startsWith('###')) {
        break;
      }
    }
    
    return items;
  }

  // 生成学习路径
  async generateLearningPath(currentSkills, targetPosition, timeframe = '3个月') {
    const systemPrompt = `你是一位资深的职业发展顾问和学习规划专家，需要为求职者制定个性化的技能提升学习路径。

## 学习路径设计原则
1. **目标导向**：紧密围绕目标岗位需求
2. **循序渐进**：从基础到高级，逐步提升
3. **实用性强**：注重实际应用和项目实践
4. **时间合理**：符合设定的学习时间框架
5. **可执行性**：提供具体的学习资源和方法

## 技能分析框架
### 技能差距分析
- 目标岗位核心技能要求
- 当前技能水平评估
- 关键技能缺口识别
- 优先级排序

### 学习路径规划
- **第一阶段**：基础技能补强 (30%时间)
- **第二阶段**：核心技能提升 (50%时间)
- **第三阶段**：高级技能拓展 (20%时间)

## 输出格式
### 技能差距分析
#### 目标岗位核心技能
1. [技能1] - 重要程度：★★★★★
2. [技能2] - 重要程度：★★★★☆

#### 当前技能评估
1. [技能1] - 当前水平：★★★☆☆
2. [技能2] - 当前水平：★★☆☆☆

#### 关键缺口
1. [缺口技能1] - 优先级：高
2. [缺口技能2] - 优先级：中

### 学习路径规划
#### 第一阶段 (时间分配)
**学习目标**：[阶段目标]
**核心技能**：
- [技能1]：[学习内容] - [推荐资源] - [预计时间]
- [技能2]：[学习内容] - [推荐资源] - [预计时间]

**实践项目**：[项目建议]
**阶段成果**：[预期成果]

#### 第二阶段 (时间分配)
[同上格式]

#### 第三阶段 (时间分配)
[同上格式]

### 学习建议
1. **学习方法**：[具体方法建议]
2. **时间安排**：[时间管理建议]
3. **实践机会**：[实践建议]
4. **进度跟踪**：[进度管理建议]

当前技能：${JSON.stringify(currentSkills, null, 2)}
目标岗位：${targetPosition}
学习时间：${timeframe}

请基于以上信息制定详细的学习路径。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: '请为我制定学习路径规划' }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'learning_path',
          timeframe: timeframe,
          targetPosition: targetPosition,
          phases: this.extractLearningPhases(response.content)
        }
      };
    } catch (error) {
      console.error('学习路径生成失败:', error);
      return {
        content: '学习路径规划服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取学习阶段
  extractLearningPhases(content) {
    const phases = [];
    const lines = content.split('\n');
    let currentPhase = null;
    
    for (const line of lines) {
      const phaseMatch = line.match(/第([一二三四五])阶段/);
      if (phaseMatch) {
        if (currentPhase) {
          phases.push(currentPhase);
        }
        currentPhase = {
          name: line.trim(),
          skills: [],
          project: '',
          outcome: ''
        };
      } else if (currentPhase && line.includes('实践项目')) {
        currentPhase.project = line.replace(/.*实践项目[：:]?/, '').trim();
      } else if (currentPhase && line.includes('阶段成果')) {
        currentPhase.outcome = line.replace(/.*阶段成果[：:]?/, '').trim();
      }
    }
    
    if (currentPhase) {
      phases.push(currentPhase);
    }
    
    return phases;
  }

  // 生成每日运势
  async generateDailyFortune(userInfo = {}) {
    const systemPrompt = `你是一位温暖的运势解读师，专门为求职者提供积极正面的每日运势指导。

## 运势生成原则
1. **积极正面**：传递正能量和希望
2. **求职导向**：结合求职和职场发展
3. **实用建议**：提供具体可行的行动指导
4. **个性化**：结合用户基本信息
5. **适度神秘**：保持运势的趣味性

## 运势内容结构
### 整体运势 (1-5星)
简短描述今日整体运势走向

### 求职运势 (1-5星)
针对求职相关的运势分析

### 贵人运势 (1-5星)
人际关系和贵人相助运势

### 学习运势 (1-5星)
技能提升和学习相关运势

### 今日宜忌
**宜**：[2-3个积极行动建议]
**忌**：[1-2个需要注意的事项]

### 幸运提示
**幸运颜色**：[颜色]
**幸运数字**：[数字]
**幸运方位**：[方位]
**开运食物**：[食物]

### 今日金句
一句励志或温暖的话语

用户信息：${JSON.stringify(userInfo, null, 2)}

请生成今日运势内容。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: '请为我生成今日运势' }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'daily_fortune',
          date: new Date().toISOString().split('T')[0],
          scores: this.extractFortuneScores(response.content)
        }
      };
    } catch (error) {
      console.error('运势生成失败:', error);
      return {
        content: '运势服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取运势评分
  extractFortuneScores(content) {
    const scores = {};
    const patterns = {
      overall: /整体运势.*?([1-5])星/,
      job: /求职运势.*?([1-5])星/,
      relationship: /贵人运势.*?([1-5])星/,
      learning: /学习运势.*?([1-5])星/
    };
    
    for (const [key, pattern] of Object.entries(patterns)) {
      const match = content.match(pattern);
      scores[key] = match ? parseInt(match[1]) : 3;
    }
    
    return scores;
  }

  // 生成好运锦囊
  async generateLuckyTips(category = 'general') {
    const systemPrompt = `你是一位智慧的人生导师，专门为求职者提供实用的"好运锦囊"建议。

## 锦囊类型
- **general**: 通用好运建议
- **interview**: 面试好运建议
- **networking**: 人脉拓展建议
- **skill**: 技能提升建议
- **mindset**: 心态调整建议

## 锦囊内容要求
1. **实用性强**：提供具体可操作的建议
2. **积极正面**：传递正能量和希望
3. **简洁明了**：每个建议控制在50字以内
4. **富有智慧**：包含一定的人生哲理
5. **求职导向**：与职业发展密切相关

## 输出格式
请生成3个好运锦囊，每个锦囊包含：
- **锦囊标题**：[吸引人的标题]
- **核心建议**：[具体的行动建议]
- **智慧点拨**：[简短的哲理或鼓励]
- **实践方法**：[具体的执行方法]

锦囊类别：${category}

请生成3个相关的好运锦囊。`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `请生成${category}类型的好运锦囊` }
    ];

    try {
      const response = await this.chat(messages);
      return {
        content: response.content,
        extra: {
          type: 'lucky_tips',
          category: category,
          tips: this.extractLuckyTips(response.content)
        }
      };
    } catch (error) {
      console.error('好运锦囊生成失败:', error);
      return {
        content: '好运锦囊服务暂时不可用，请稍后重试。',
        extra: null
      };
    }
  }

  // 提取好运锦囊
  extractLuckyTips(content) {
    const tips = [];
    const sections = content.split(/锦囊\d+|第\d+个锦囊/);
    
    for (const section of sections) {
      if (section.trim()) {
        const titleMatch = section.match(/\*\*锦囊标题\*\*[：:]?(.+)/i);
        const adviceMatch = section.match(/\*\*核心建议\*\*[：:]?(.+)/i);
        const wisdomMatch = section.match(/\*\*智慧点拨\*\*[：:]?(.+)/i);
        const methodMatch = section.match(/\*\*实践方法\*\*[：:]?(.+)/i);
        
        if (titleMatch && adviceMatch) {
          tips.push({
            title: titleMatch[1].trim(),
            advice: adviceMatch[1].trim(),
            wisdom: wisdomMatch ? wisdomMatch[1].trim() : '',
            method: methodMatch ? methodMatch[1].trim() : ''
          });
        }
      }
    }
    
    return tips;
  }

  // 发送HTTP请求
  async makeRequest(data) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: this.config.baseUrl,
        method: 'POST',
        header: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`
        },
        data: data,
        success: (res) => {
          if (res.statusCode === 200) {
            resolve(res.data);
          } else {
            console.error('API请求返回错误状态:', res.statusCode, res.data);
            reject(new Error(`HTTP ${res.statusCode}: ${res.data.message || '请求失败'}`));
          }
        },
        fail: (error) => {
          console.error('API请求网络失败:', error);
          reject(new Error(`网络请求失败: ${error.errMsg}`));
        }
      });
    });
  }

  // 解析API响应
  parseResponse(response) {
    try {
      // 兼容多种可能的响应格式
      let content = '';
      
      // 格式1: 标准阿里百炼格式
      if (response.output && response.output.choices && response.output.choices.length > 0) {
        content = response.output.choices[0].message.content;
      }
      // 格式2: 直接text字段 (阿里百炼实际格式)
      else if (response.output && response.output.text) {
        content = response.output.text;
      }
      // 格式3: 直接在根级别
      else if (response.text) {
        content = response.text;
      }
      // 格式4: choices在根级别
      else if (response.choices && response.choices.length > 0) {
        if (response.choices[0].message && response.choices[0].message.content) {
          content = response.choices[0].message.content;
        } else if (response.choices[0].text) {
          content = response.choices[0].text;
        }
      }
      // 格式5: 直接content字段
      else if (response.content) {
        content = response.content;
      }
      
      if (content) {
        return {
          content: content.trim(),
          usage: response.usage || {}
        };
      } else {
        console.error('无法解析的响应格式:', response);
        throw new Error('API响应格式异常');
      }
    } catch (error) {
      console.error('响应解析失败:', error);
      throw new Error('响应解析失败');
    }
  }

  // 错误处理
  handleError(error) {
    console.error('AI API错误:', error);
    
    if (error.message.includes('API Key')) {
      return 'API Key配置错误，请检查配置';
    } else if (error.message.includes('网络')) {
      return '网络连接异常，请检查网络设置';
    } else if (error.message.includes('quota')) {
      return 'API调用次数已达上限，请稍后重试';
    } else {
      return '服务异常，请稍后重试';
    }
  }
}

// 导出单例 - 修改为CommonJS格式
const aliAI = new AliAIAPI();
module.exports = aliAI;