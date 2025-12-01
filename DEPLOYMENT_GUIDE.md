# 番茄钟协作应用 - 部署指南

## 🚀 部署选项

### 选项1: Vercel部署（推荐）

#### 准备工作
1. 注册 [Vercel](https://vercel.com) 账号
2. 连接你的GitHub/GitLab/Bitbucket账号
3. 确保项目已推送到代码仓库

#### 自动部署
1. 在Vercel控制台点击"New Project"
2. 选择你的代码仓库
3. Vercel会自动识别项目类型并配置构建设置
4. 点击"Deploy"开始部署

#### 手动配置（如果需要）
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 选项2: Netlify部署

#### 准备工作
1. 注册 [Netlify](https://netlify.com) 账号
2. 连接你的代码仓库

#### 部署步骤
1. 在Netlify控制台点击"New site from Git"
2. 选择你的代码仓库
3. 配置构建设置：
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. 点击"Deploy site"

### 选项3: 本地开发服务器

#### 开发模式
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

#### 生产构建
```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview

# 本地服务器运行
npx serve dist
```

## 🔧 环境配置

### 必需环境变量
```env
# Vercel自动配置，无需手动设置
NODE_ENV=production
```

### 可选环境变量
```env
# 数据库连接（如果使用外部数据库）
DATABASE_URL=

# Redis连接（如果使用外部Redis）
REDIS_URL=

# API基础URL
VITE_API_BASE_URL=/api
```

## 📁 构建输出

构建完成后，会在项目根目录生成 `dist/` 文件夹，包含：
- 静态HTML/CSS/JS文件
- 优化后的资源文件
- 生产环境配置

## 🌐 域名配置

### Vercel
- 自动分配 `.vercel.app` 域名
- 支持自定义域名
- 自动HTTPS证书

### Netlify
- 自动分配 `.netlify.app` 域名
- 支持自定义域名
- 自动HTTPS证书

## 🔒 安全配置

### HTTPS
- 所有部署平台自动提供HTTPS
- 证书自动续期
- HSTS头部配置

### 环境隔离
- 开发/预览/生产环境分离
- 环境变量独立配置
- 构建产物隔离

### 访问控制
- 基于IP的限制（可选）
- 基本认证（可选）
- JWT令牌认证（未来功能）

## 📊 监控和分析

### Vercel Analytics
- 实时性能监控
- Core Web Vitals追踪
- 用户行为分析

### 自建监控
```javascript
// 性能监控示例
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🚀 CI/CD配置

### GitHub Actions
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./
```

## 🐛 故障排除

### 常见问题

#### 1. 构建失败
```bash
# 清除缓存
npm run clean

# 重新安装依赖
rm -rf node_modules
npm install

# 重新构建
npm run build
```

#### 2. API调用失败
- 检查网络连接
- 验证API端点URL
- 查看浏览器控制台错误
- 检查CORS配置

#### 3. 样式问题
- 确认Tailwind CSS配置
- 检查CSS文件导入
- 验证类名拼写
- 清除浏览器缓存

### 调试工具
- **React DevTools** - React组件调试
- **Redux DevTools** - 状态管理调试
- **Network Panel** - 网络请求分析
- **Console** - JavaScript错误查看

## 📱 移动端优化

### 响应式设计
- 移动优先的设计原则
- 断点：sm(640px), md(768px), lg(1024px), xl(1280px)
- 触摸友好的交互元素
- 优化的字体大小

### PWA支持
- Web App Manifest
- Service Worker
- 离线功能
- 添加到主屏幕

## 🔮 扩展功能

### 即将推出
- [ ] 多人视频通话
- [ ] 任务管理系统
- [ ] 日历集成
- [ ] 移动端App
- [ ] 桌面客户端

### 技术升级
- [ ] PWA完整支持
- [ ] WebRTC实时通信
- [ ] AI智能分析
- [ ] 区块链积分系统

## 📞 技术支持

### 文档资源
- [项目文档](README.md)
- [设计文档](design.md)
- [交互设计](interaction.md)
- [项目概览](PROJECT_OVERVIEW.md)

### 社区支持
- GitHub Issues
- GitHub Discussions
- 技术交流群
- 邮件支持

---

**🎉 部署完成！享受你的番茄钟协作体验吧！** 🍅✨