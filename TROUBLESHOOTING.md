# 🔧 故障排除指南

## 常见问题解决方案

### 1. 日期时间显示错误

**问题症状**: 
- 控制台显示 `date.getTime is not a function` 错误
- 侧边栏会话列表显示异常

**解决方案**:
1. **清除浏览器存储**:
   - 打开浏览器开发者工具 (F12)
   - 进入 `Application` 或 `存储` 标签
   - 找到 `Local Storage` → `http://localhost:3000`
   - 删除 `chat-store` 项目
   - 刷新页面

2. **或者在控制台执行**:
   ```javascript
   localStorage.removeItem('chat-store');
   location.reload();
   ```

### 2. 页面样式异常

**问题症状**:
- 页面没有赛博朋克风格
- 颜色显示不正确

**解决方案**:
1. 确保 Tailwind CSS 正确加载
2. 清除浏览器缓存
3. 检查控制台是否有 CSS 错误

### 3. API 调用失败

**问题症状**:
- 收到 401 错误
- 模型无法响应

**解决方案**:
1. 检查 API 密钥配置
2. 尝试使用免费的本地模型 (Ollama)
3. 参考 `API_ERROR_GUIDE.md` 文档

### 4. 开发环境问题

**问题症状**:
- 应用无法启动
- 编译错误

**解决方案**:
1. 确保 Node.js 版本 >= 16
2. 重新安装依赖: `npm install`
3. 清除 node_modules: `rm -rf node_modules && npm install`

## 重置应用数据

如果遇到严重的数据问题，可以完全重置应用:

```javascript
// 在浏览器控制台执行
localStorage.clear();
sessionStorage.clear();
location.reload();
```

## 联系支持

如果问题仍然存在，请提供:
1. 浏览器控制台的完整错误信息
2. 使用的浏览器版本
3. 操作系统信息
4. 重现问题的步骤