# SestidAI - 赛博朋克风格 AI 聊天助手

一个基于 React + TypeScript + Vite 构建的现代化 AI 聊天应用，采用赛博朋克视觉风格设计。

## ✨ 特性

- 🎮 **赛博朋克风格设计** - 霓虹色彩、发光效果、未来感十足的 UI
- 🤖 **多模型支持** - 支持多种免费开源的大语言模型
- 💬 **智能对话** - 流畅的聊天体验，支持 Markdown 和代码高亮
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🔄 **实时动画** - 使用 Framer Motion 实现流畅的交互动画
- 💾 **数据持久化** - 自动保存聊天历史和用户设置

## 🚀 支持的模型

### 免费云端模型 (推荐)
- **Hugging Face Mistral 7B** - 无需密钥，即开即用
- **Hugging Face Llama 2 7B Chat** - 免费对话模型
- **DeepSeek Chat** - 注册即送大量免费额度，中文友好
- **Groq Mixtral 8x7B** - 超快推理速度，每天免费额度
- **Together AI Llama 2 70B** - 开源模型专家，$5 免费额度

### API 密钥获取
详细的免费 API 密钥获取指南请查看：[FREE_API_GUIDE.md](FREE_API_GUIDE.md)

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS
- **动画库**: Framer Motion
- **状态管理**: Zustand
- **Markdown 渲染**: React Markdown
- **代码高亮**: React Syntax Highlighter

## 📦 安装和运行

### 环境要求
- Node.js 16+ 
- npm 或 yarn

### 快速开始

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd sestidAI
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **访问应用**
   打开浏览器访问 `http://localhost:3000`

## 🔧 配置说明

### 免费模型使用 (推荐)

所有模型都是免费的开源模型，不需要本地安装：

1. **无需密钥模型** (最简单)
   - Hugging Face 的所有模型都可以直接使用
   - 无需注册，无需配置
   - 即开即用

2. **需要免费 API 密钥模型**
   - **DeepSeek**: 注册即送 10万 tokens
   - **Groq**: 每天 100 次免费调用
   - **Together AI**: $5 免费额度

### API 密钥获取指南

详细的获取步骤请参考：[FREE_API_GUIDE.md](FREE_API_GUIDE.md)

**快速链接**：
- [DeepSeek 注册](https://platform.deepseek.com/) - 最推荐，中文友好
- [Groq 注册](https://console.groq.com/) - 最快速度
- [Together AI 注册](https://together.ai/) - 模型丰富

## 🎨 自定义主题

项目支持多种赛博朋克主题变体：
- **Cyber Blue** - 经典蓝色霓虹风格
- **Matrix Green** - 黑客帝国绿色风格  
- **Neon Pink** - 粉色霓虹风格

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── ChatInterface.tsx   # 聊天界面
│   ├── MessageList.tsx     # 消息列表
│   ├── MessageBubble.tsx   # 消息气泡
│   ├── Sidebar.tsx         # 侧边栏
│   ├── Header.tsx          # 顶部导航
│   └── ModelSelector.tsx   # 模型选择器
├── services/           # API 服务
│   └── api.ts             # AI 模型 API 调用
├── store/              # 状态管理
│   └── chatStore.ts       # 聊天状态存储
├── types/              # TypeScript 类型定义
│   └── index.ts           # 通用类型
├── utils/              # 工具函数
│   └── dateUtils.ts       # 日期处理工具
└── styles/             # 样式文件
    └── index.css          # 全局样式
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [React](https://reactjs.org/) - UI 框架
- [Vite](https://vitejs.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Framer Motion](https://www.framer.com/motion/) - 动画库
- [Heroicons](https://heroicons.com/) - 图标库
- [Ollama](https://ollama.ai/) - 本地 LLM 运行时

---

Made with ❤️ and 🤖 by SestidAI Team