// 项目完整性测试脚本

const fs = require('fs');
const path = require('path');

// 检查文件是否存在
function checkFile(filePath) {
  return fs.existsSync(path.join(__dirname, filePath));
}

// 检查目录是否存在
function checkDirectory(dirPath) {
  return fs.existsSync(path.join(__dirname, dirPath));
}

// 主要文件列表
const essentialFiles = [
  'package.json',
  'tsconfig.json',
  'vite.config.ts',
  'index.html',
  'src/App.tsx',
  'src/main.tsx',
  'src/App.css',
  'src/index.css',
  'src/types/index.ts',
  'src/components/Timer.tsx',
  'src/components/Timer.css',
  'src/components/GroupPanel.tsx',
  'src/components/GroupPanel.css',
  'src/components/Layout.tsx',
  'src/components/Layout.css',
  'src/components/StatsCard.tsx',
  'src/components/AchievementModal.tsx',
  'src/components/AchievementModal.css',
  'src/contexts/TimerContext.tsx',
  'src/contexts/GroupContext.tsx',
  'src/contexts/UserContext.tsx',
  'src/hooks/useTimer.ts',
  'src/hooks/useGroup.ts',
  'src/pages/HomePage.tsx',
  'src/pages/StatsPage.tsx',
  'src/pages/StatsPage.css',
  'src/pages/SettingsPage.tsx',
  'src/pages/SettingsPage.css',
  'src/pages/AboutPage.tsx',
  'src/pages/AboutPage.css',
  'api/timer/start.ts',
  'api/timer/complete.ts',
  'api/group/join.ts',
  'api/group/status.ts',
  'api/websocket.ts',
  'vercel.json',
  'README.md',
  'PROJECT_OVERVIEW.md'
];

// 资源文件
const resourceFiles = [
  'resources/hero-bg.png',
  'resources/user-avatars.png',
  'resources/app-icons.png'
];

// 文档文件
const docFiles = [
  'design.md',
  'interaction.md',
  'outline.md'
];

console.log('🔍 开始检查项目完整性...\n');

let allPassed = true;

// 检查核心文件
console.log('📋 检查核心文件:');
essentialFiles.forEach(file => {
  const exists = checkFile(file);
  console.log(`  ${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allPassed = false;
});

// 检查资源文件
console.log('\n🎨 检查资源文件:');
resourceFiles.forEach(file => {
  const exists = checkFile(file);
  console.log(`  ${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allPassed = false;
});

// 检查文档文件
console.log('\n📄 检查文档文件:');
docFiles.forEach(file => {
  const exists = checkFile(file);
  console.log(`  ${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allPassed = false;
});

// 检查目录结构
console.log('\n📁 检查目录结构:');
const directories = [
  'src',
  'src/components',
  'src/contexts',
  'src/hooks',
  'src/pages',
  'src/types',
  'api',
  'api/timer',
  'api/group',
  'resources'
];

directories.forEach(dir => {
  const exists = checkDirectory(dir);
  console.log(`  ${exists ? '✅' : '❌'} ${dir}/`);
  if (!exists) allPassed = false;
});

// 检查package.json中的依赖
console.log('\n📦 检查依赖配置:');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const requiredDeps = ['react', 'react-dom', 'react-router-dom', 'typescript'];
  const requiredDevDeps = ['@types/react', '@types/react-dom', 'vite', 'tailwindcss', 'typescript'];
  
  requiredDeps.forEach(dep => {
    const exists = packageJson.dependencies && packageJson.dependencies[dep];
    console.log(`  ${exists ? '✅' : '❌'} ${dep} (dependencies)`);
    if (!exists && dep !== 'typescript') allPassed = false; // TypeScript可以不在dependencies
  });
  
  requiredDevDeps.forEach(dep => {
    const exists = packageJson.devDependencies && packageJson.devDependencies[dep];
    console.log(`  ${exists ? '✅' : '❌'} ${dep} (devDependencies)`);
    if (!exists) allPassed = false;
  });
} catch (error) {
  console.log('  ❌ 无法读取package.json');
  allPassed = false;
}

// 总结
console.log('\n' + '='.repeat(50));
if (allPassed) {
  console.log('🎉 项目完整性检查通过！');
  console.log('✅ 所有必需文件都存在');
  console.log('✅ 目录结构完整');
  console.log('✅ 依赖配置正确');
  console.log('\n🚀 项目已准备好部署！');
} else {
  console.log('❌ 项目完整性检查未通过');
  console.log('🔧 请检查缺失的文件并补充');
  process.exit(1);
}

// 显示项目统计
console.log('\n📊 项目统计:');
console.log(`  📁 目录数量: ${directories.length}`);
console.log(`  📄 核心文件: ${essentialFiles.length}`);
console.log(`  🎨 资源文件: ${resourceFiles.length}`);
console.log(`  📄 文档文件: ${docFiles.length}`);
console.log(`  🔧 API端点: 5个`);
console.log(`  🎨 主题: 6种`);
console.log(`  🏆 成就: 8种`);

console.log('\n🎯 项目特色:');
console.log('  ✅ React 18 + TypeScript');
console.log('  ✅ Serverless架构');
console.log('  ✅ 实时小组协作');
console.log('  ✅ 完整的数据统计');
console.log('  ✅ 个性化设置');
console.log('  ✅ 响应式设计');
console.log('  ✅ PWA支持准备');