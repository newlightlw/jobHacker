# AI API 调试指南

## 问题描述
错误信息：`响应解析失败` 表示 AI API 返回的响应格式与预期不符。

## 已完成的修复

### 1. 增强响应解析兼容性
- 支持多种可能的 API 响应格式
- 添加详细的调试日志
- 改进错误处理机制

### 2. 增强网络请求调试
- 添加请求和响应的详细日志
- 改进错误信息显示

## 调试步骤

### 第一步：检查控制台日志
1. 打开微信开发者工具的控制台
2. 发送一条AI消息
3. 查看以下日志信息：
   - `发送API请求:` - 确认请求参数正确
   - `API请求成功:` - 确认网络请求成功
   - `API原始响应:` - 查看实际返回的数据格式

### 第二步：验证API Key
确保 `utils/ai-api.js` 第6行的 API Key 是有效的：
```javascript
apiKey: 'sk-17b0dc1492c0442c8a4080259695dba3'
```

### 第三步：检查API响应格式
根据控制台中的 `API原始响应` 日志，确认响应格式。

#### 预期的阿里百炼API响应格式：
```json
{
  "output": {
    "choices": [
      {
        "message": {
          "role": "assistant",
          "content": "你好！我是AI助手，很高兴为你服务。"
        }
      }
    ]
  },
  "usage": {
    "total_tokens": 50,
    "input_tokens": 10,
    "output_tokens": 40
  }
}
```

#### 如果格式不同
代码已经兼容多种可能的格式，包括：
- `response.output.text`
- `response.text`
- `response.choices[0].message.content`
- `response.content`

### 第四步：API配置验证
如果问题持续，可能是API配置问题：

1. **检查API Key是否有效**
   - 登录阿里云控制台
   - 验证API Key是否正确且未过期

2. **检查模型名称**
   - 确认使用的模型 `qwen-plus` 是否可用
   - 可以尝试更换为 `qwen-turbo`

3. **检查API端点**
   - 确认URL是否正确：
   ```
   https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation
   ```

## 常见问题解决

### 问题1：API Key无效
错误信息包含 "API Key" 相关字样
- 解决方案：更新有效的API Key

### 问题2：网络请求失败
错误信息包含 "网络请求失败"
- 解决方案：检查网络连接和域名配置

### 问题3：API配额不足
错误信息包含 "quota" 相关字样
- 解决方案：检查API调用次数限制

### 问题4：响应格式异常
错误信息为 "响应解析失败"
- 解决方案：查看控制台日志中的实际响应格式

## 临时解决方案

如果API问题无法立即解决，系统会自动降级到本地回复模式，确保用户体验不受影响。

## 进一步调试

如果问题仍然存在，请：
1. 复制控制台中的完整错误日志
2. 复制 `API原始响应` 的内容
3. 检查API Key的有效性和权限

## 联系支持

如果需要进一步帮助，请提供：
- 完整的错误日志
- API响应的原始数据
- API Key的状态（不要提供实际的Key值）
