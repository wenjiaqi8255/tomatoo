# 番茄钟协作应用

一个基于React + TypeScript + Serverless架构的现代化番茄钟协作工具。

## 🚀 功能特性

### 核心功能
- **番茄钟计时器** - 25分钟工作 + 5分钟休息的经典番茄工作法
- **小组协作** - 实时查看成员状态，互相激励
- **数据统计** - 详细的专注时长、完成次数统计
- **成就系统** - 解锁各种专注成就，增加动力
- **个性化设置** - 自定义时间、主题、通知等

### 技术特色
- **React 18** - 现代React框架，Hooks优化
- **TypeScript** - 类型安全，开发体验佳
- **Tailwind CSS** - 实用优先的CSS框架
- **Serverless架构** - 边缘函数，自动扩缩容
- **实时同步** - WebSocket模拟实时协作

## 📁 项目结构

```
├── src/                    # 前端源码
│   ├── components/         # React组件
│   ├── contexts/          # React Context
│   ├── hooks/             # 自定义Hooks
│   ├── pages/             # 页面组件
│   ├── types/             # TypeScript类型定义
│   └── App.tsx            # 主应用组件
├── api/                   # Serverless API
│   ├── timer/             # 计时器相关API
│   ├── group/             # 小组协作API
│   └── websocket.ts       # 实时通信API
├── resources/             # 静态资源
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript配置
├── vite.config.ts         # Vite构建配置
└── vercel.json           # Vercel部署配置
```

## 🛠️ 技术栈

### 前端
- **React 18** - 用户界面库
- **TypeScript** - 类型安全的JavaScript
- **Tailwind CSS** - CSS框架
- **React Router** - 路由管理
- **Vite** - 构建工具

### 后端
- **Vercel Edge Functions** - Serverless边缘函数
- **Node.js 18** - 运行时环境
- **WebSocket** - 实时通信
- **Redis** - 缓存和会话存储（模拟）

### 数据可视化
- **ECharts.js** - 图表库
- **Anime.js** - 动画库
- **p5.js** - 创意编程

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm/yarn

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建项目
```bash
npm run build
```

### 部署到Vercel
```bash
npm run build
vercel --prod
```

## 📱 页面介绍

### 首页 (Home)
- 番茄钟计时器主界面
- 小组协作面板
- 个人统计概览
- 成就展示

### 统计页面 (Stats)
- 详细的数据分析
- 专注趋势图表
- 成就徽章展示
- 小组协作统计

### 设置页面 (Settings)
- 个人资料管理
- 时间参数设置
- 通知偏好设置
- 主题切换
- 数据导出/导入

### 关于页面 (About)
- 应用介绍
- 番茄工作法说明
- 技术栈展示
- 使用指南

## 🎯 使用指南

### 开始专注
1. 点击"开始专注"按钮
2. 25分钟倒计时开始
3. 专注工作，避免干扰
4. 时间结束后自动进入休息

### 小组协作
1. 点击"加入小组"
2. 输入邀请码或创建新组
3. 查看成员实时状态
4. 互相激励，共同进步

### 查看统计
1. 访问统计页面
2. 查看专注趋势图表
3. 了解工作效率模式
4. 解锁新成就

## 🔧 自定义配置

### 时间设置
- 工作时间：15-60分钟
- 休息时间：3-15分钟
- 长休息时间：10-30分钟

### 主题选择
- 番茄红 (默认)
- 薄荷绿
- 海洋蓝
- 日落橙
- 优雅紫
- 深空灰

### 通知设置
- 桌面通知
- 声音提醒
- 小组通知
- 休息提醒

## 📊 数据管理

### 本地存储
- 用户设置
- 统计数据
- 成就记录
- 小组信息

### 数据导出
- JSON格式导出
- 包含所有历史数据
- 便于备份和迁移

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 开发规范
- 使用TypeScript
- 遵循ESLint规则
- 添加单元测试
- 更新文档

## 📄 许可证

MIT License

## 👥 联系方式

- 📧 邮箱：support@pomodoro.app
- 🐛 Issue报告：[GitHub Issues](https://github.com/your-repo/issues)
- 💡 功能建议：[GitHub Discussions](https://github.com/your-repo/discussions)

---

**专注让每一天都更有价值** 🍅✨