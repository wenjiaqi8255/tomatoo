import React from 'react';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="floating-animation inline-block text-6xl mb-4">🍅</div>
          <h1 className="text-4xl font-bold gradient-text mb-4">关于番茄钟协作</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            一个简单而强大的专注工具，基于番茄工作法，帮助你提高工作效率，
            与志同道合的伙伴一起成长。
          </p>
        </div>

        {/* App Introduction */}
        <div className="content-card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            什么是番茄钟协作？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-600 mb-4">
                番茄钟协作是一个基于番茄工作法的在线专注工具，它不仅提供传统的番茄计时功能，
                还增加了小组协作的特性，让你可以与朋友或同事一起保持专注。
              </p>
              <p className="text-gray-600 mb-6">
                通过实时同步功能，你可以看到小组成员的专注状态，互相激励，形成良好的工作习惯。
                无论是个人学习、远程办公还是团队协作，番茄钟协作都能为你提供支持。
              </p>
              <div className="flex items-center space-x-4">
                <span className="version-badge">v1.0.0</span>
                <span className="text-sm text-gray-500">基于现代Web技术构建</span>
              </div>
            </div>
            <div className="text-center">
              <div className="inline-block p-8 bg-gradient-to-br from-red-50 to-red-100 rounded-3xl">
                <div className="text-8xl">⏰</div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Features */}
        <div className="content-card">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            核心功能
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="feature-icon bg-red-100 text-red-500">🎯</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">科学计时</h3>
              <p className="text-gray-600 text-sm">
                基于番茄工作法，25分钟专注工作，5分钟短暂休息，每4个番茄钟后15分钟长休息，
                最大化工作效率。
              </p>
            </div>
            <div className="text-center">
              <div className="feature-icon bg-green-100 text-green-500">👥</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">团队协作</h3>
              <p className="text-gray-600 text-sm">
                实时查看小组成员的专注状态，加入他人的专注周期，互相激励，共同进步。
              </p>
            </div>
            <div className="text-center">
              <div className="feature-icon bg-yellow-100 text-yellow-500">📊</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">数据分析</h3>
              <p className="text-gray-600 text-sm">
                详细的专注统计，包括每日完成情况、专注时长趋势、成就系统等，
                帮助你了解自己的工作效率。
              </p>
            </div>
          </div>
        </div>

        {/* Pomodoro Technique */}
        <div className="content-card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            什么是番茄工作法？
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-600 mb-4">
                番茄工作法（Pomodoro Technique）是一种时间管理方法，由意大利人Francesco Cirillo于1980年代发明。
                这种方法使用厨房计时器来将工作时间分割成25分钟的专注时段，称为"番茄钟"。
              </p>
              <p className="text-gray-600 mb-6">
                每个番茄钟之间安排5分钟的短暂休息，每完成4个番茄钟后进行一次15-30分钟的长休息。
                这种方法有助于保持专注，避免疲劳，提高工作效率。
              </p>
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">基本原则：</h4>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• 一个番茄钟不可分割</li>
                  <li>• 如果中断，番茄钟需要重新开始</li>
                  <li>• 超过5-7个番茄钟需要调整任务</li>
                  <li>• 每个番茄钟后必须休息</li>
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">使用步骤：</h3>
              <div className="space-y-4">
                <div className="timeline-item">
                  <h4 className="font-medium text-gray-800">1. 规划任务</h4>
                  <p className="text-sm text-gray-600">确定今天要完成的任务，按优先级排序</p>
                </div>
                <div className="timeline-item">
                  <h4 className="font-medium text-gray-800">2. 设置计时器</h4>
                  <p className="text-sm text-gray-600">设置25分钟的番茄钟计时器</p>
                </div>
                <div className="timeline-item">
                  <h4 className="font-medium text-gray-800">3. 专注工作</h4>
                  <p className="text-sm text-gray-600">在25分钟内专注工作，不受干扰</p>
                </div>
                <div className="timeline-item">
                  <h4 className="font-medium text-gray-800">4. 短暂休息</h4>
                  <p className="text-sm text-gray-600">番茄钟结束后休息5分钟</p>
                </div>
                <div className="timeline-item">
                  <h4 className="font-medium text-gray-800">5. 长休息</h4>
                  <p className="text-sm text-gray-600">每4个番茄钟后进行15-30分钟长休息</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Features */}
        <div className="content-card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            技术特色
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">前端技术</h3>
              <div className="space-y-3">
                <div className="tech-item">
                  <div className="tech-icon react">R</div>
                  <div>
                    <div className="font-medium text-gray-800">React 18</div>
                    <div className="text-sm text-gray-600">现代React框架，Hooks优化</div>
                  </div>
                </div>
                <div className="tech-item">
                  <div className="tech-icon typescript">TS</div>
                  <div>
                    <div className="font-medium text-gray-800">TypeScript</div>
                    <div className="text-sm text-gray-600">类型安全，开发体验佳</div>
                  </div>
                </div>
                <div className="tech-item">
                  <div className="tech-icon tailwind">TW</div>
                  <div>
                    <div className="font-medium text-gray-800">Tailwind CSS</div>
                    <div className="text-sm text-gray-600">实用优先的CSS框架</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">后端技术</h3>
              <div className="space-y-3">
                <div className="tech-item">
                  <div className="tech-icon serverless">⚡</div>
                  <div>
                    <div className="font-medium text-gray-800">Serverless</div>
                    <div className="text-sm text-gray-600">边缘函数，自动扩缩容</div>
                  </div>
                </div>
                <div className="tech-item">
                  <div className="tech-icon websocket">🔄</div>
                  <div>
                    <div className="font-medium text-gray-800">WebSocket</div>
                    <div className="text-sm text-gray-600">实时双向通信</div>
                  </div>
                </div>
                <div className="tech-item">
                  <div className="tech-icon redis">🔴</div>
                  <div>
                    <div className="font-medium text-gray-800">Redis</div>
                    <div className="text-sm text-gray-600">高性能缓存和会话存储</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Start */}
        <div className="content-card">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            快速开始
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-500">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">开始专注</h3>
              <p className="text-gray-600 text-sm">
                点击"开始专注"按钮，开始25分钟的番茄钟。你可以看到圆形进度条显示剩余时间。
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-500">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">查看小组</h3>
              <p className="text-gray-600 text-sm">
                在右侧面板查看小组成员的专注状态，可以加入他人的专注周期或邀请朋友加入。
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-yellow-500">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">查看统计</h3>
              <p className="text-gray-600 text-sm">
                完成专注后查看统计数据，了解你的专注习惯，解锁成就徽章，持续改进。
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="content-card text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">联系我们</h2>
          <p className="text-gray-600 mb-6">
            如果你有任何问题、建议或想要贡献代码，欢迎通过以下方式联系我们
          </p>
          <div className="flex justify-center space-x-4">
            <button className="btn-primary">
              <span className="mr-2">📧</span>
              发送邮件
            </button>
            <button className="btn-primary">
              <span className="mr-2">🐛</span>
              报告问题
            </button>
            <button className="btn-primary">
              <span className="mr-2">💡</span>
              功能建议
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;