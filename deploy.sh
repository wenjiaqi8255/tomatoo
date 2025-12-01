#!/bin/bash

# 番茄钟协作应用部署脚本

echo "🍅 开始部署番茄钟协作应用..."

# 安装依赖
echo "📦 安装依赖..."
npm install

# 构建项目
echo "🔨 构建项目..."
npm run build

# 检查构建结果
if [ -d "dist" ]; then
    echo "✅ 构建成功"
else
    echo "❌ 构建失败"
    exit 1
fi

# 部署到Vercel
echo "🚀 部署到Vercel..."
if command -v vercel &> /dev/null; then
    vercel --prod
else
    echo "⚠️  未安装Vercel CLI，请先安装: npm i -g vercel"
    echo "📁 构建文件已生成在 dist 目录"
fi

echo "🎉 部署完成！"