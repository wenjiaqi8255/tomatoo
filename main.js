// 番茄钟协作应用 - 主要JavaScript逻辑

class PomodoroTimer {
    constructor() {
        this.workTime = 25 * 60; // 25分钟工作时间
        this.breakTime = 5 * 60; // 5分钟休息时间
        this.longBreakTime = 15 * 60; // 15分钟长休息时间
        this.currentTime = this.workTime;
        this.isRunning = false;
        this.isWorkSession = true;
        this.sessionCount = 1;
        this.completedSessions = 0;
        this.timer = null;
        
        // 小组相关
        this.groupMembers = this.initializeGroupMembers();
        this.currentUser = {
            name: '我',
            avatar: '👤',
            status: 'offline',
            progress: 0
        };
        
        // 统计数据
        this.stats = this.loadStats();
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
        this.renderGroupMembers();
        this.initializeParticles();
        this.startGroupSimulation();
    }
    
    initializeElements() {
        this.timerDisplay = document.getElementById('timer-display');
        this.timerStatus = document.getElementById('timer-status');
        this.timerSession = document.getElementById('timer-session');
        this.startBtn = document.getElementById('start-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.btnText = document.getElementById('btn-text');
        this.timerCircle = document.getElementById('timer-circle');
        this.achievementModal = document.getElementById('achievement-modal');
        this.closeAchievementBtn = document.getElementById('close-achievement');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.toggleTimer());
        this.resetBtn.addEventListener('click', () => this.resetTimer());
        this.closeAchievementBtn.addEventListener('click', () => this.closeAchievementModal());
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.toggleTimer();
            }
        });
    }
    
    initializeGroupMembers() {
        const names = ['小明', '小红', '小李', '小王', '小张'];
        const avatars = ['😊', '😎', '🤓', '😄', '🥳'];
        
        return names.map((name, index) => ({
            name,
            avatar: avatars[index],
            status: Math.random() > 0.3 ? 'focusing' : 'resting',
            progress: Math.random(),
            sessionTime: Math.floor(Math.random() * 25) + 1
        }));
    }
    
    startGroupSimulation() {
        // 模拟小组成员状态变化
        setInterval(() => {
            this.groupMembers.forEach(member => {
                if (Math.random() > 0.8) {
                    member.status = member.status === 'focusing' ? 'resting' : 'focusing';
                    member.progress = Math.random();
                    member.sessionTime = Math.floor(Math.random() * 25) + 1;
                }
            });
            this.renderGroupMembers();
        }, 5000);
        
        // 更新小组统计数据
        setInterval(() => {
            const todayCount = Math.floor(Math.random() * 5) + 20;
            document.getElementById('group-today-count').textContent = `${todayCount} 个`;
        }, 30000);
    }
    
    renderGroupMembers() {
        const container = document.getElementById('group-members');
        container.innerHTML = '';
        
        // 添加当前用户
        const currentUserElement = this.createMemberElement(this.currentUser);
        container.appendChild(currentUserElement);
        
        // 添加其他成员
        this.groupMembers.forEach(member => {
            const memberElement = this.createMemberElement(member);
            container.appendChild(memberElement);
        });
    }
    
    createMemberElement(member) {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-3 member-card';
        
        const statusClass = `status-${member.status}`;
        const statusText = {
            'focusing': '专注中',
            'resting': '休息中',
            'offline': '离线'
        };
        
        const progressWidth = member.status === 'focusing' ? 
            (member.progress * 100) : 
            (member.progress * 100);
        
        div.innerHTML = `
            <div class="flex items-center space-x-3">
                <div class="relative">
                    <span class="text-2xl">${member.avatar}</span>
                    <span class="status-indicator ${statusClass} absolute -bottom-1 -right-1"></span>
                </div>
                <div>
                    <div class="font-medium text-gray-800">${member.name}</div>
                    <div class="text-sm text-gray-600 flex items-center">
                        <span class="status-indicator ${statusClass}"></span>
                        ${statusText[member.status]}
                    </div>
                </div>
            </div>
            <div class="text-right">
                ${member.status === 'focusing' ? 
                    `<div class="text-sm text-gray-600">${member.sessionTime}分钟</div>` :
                    `<div class="text-sm text-gray-600">休息中</div>`
                }
                <div class="w-16 h-2 bg-gray-200 rounded-full mt-1">
                    <div class="h-full bg-red-400 rounded-full transition-all duration-500" 
                         style="width: ${progressWidth}%"></div>
                </div>
            </div>
        `;
        
        return div;
    }
    
    toggleTimer() {
        if (this.isRunning) {
            this.pauseTimer();
        } else {
            this.startTimer();
        }
    }
    
    startTimer() {
        this.isRunning = true;
        this.btnText.textContent = '暂停';
        this.startBtn.innerHTML = '<span id="btn-text">暂停</span>';
        
        // 更新当前用户状态
        this.currentUser.status = 'focusing';
        this.renderGroupMembers();
        
        // 移除呼吸动画
        this.timerCircle.classList.remove('pulse-animation');
        
        this.timer = setInterval(() => {
            this.currentTime--;
            this.updateDisplay();
            
            if (this.currentTime <= 0) {
                this.completeSession();
            }
        }, 1000);
        
        // 开始动画
        this.animateTimerStart();
    }
    
    pauseTimer() {
        this.isRunning = false;
        this.btnText.textContent = '继续';
        this.startBtn.innerHTML = '<span id="btn-text">继续</span>';
        
        // 更新当前用户状态
        this.currentUser.status = 'offline';
        this.renderGroupMembers();
        
        // 添加呼吸动画
        this.timerCircle.classList.add('pulse-animation');
        
        clearInterval(this.timer);
    }
    
    resetTimer() {
        this.isRunning = false;
        clearInterval(this.timer);
        this.currentTime = this.isWorkSession ? this.workTime : this.breakTime;
        this.btnText.textContent = '开始专注';
        this.startBtn.innerHTML = '<span id="btn-text">开始专注</span>';
        
        // 更新当前用户状态
        this.currentUser.status = 'offline';
        this.renderGroupMembers();
        
        // 添加呼吸动画
        this.timerCircle.classList.add('pulse-animation');
        
        this.updateDisplay();
        this.animateReset();
    }
    
    completeSession() {
        clearInterval(this.timer);
        this.isRunning = false;
        
        if (this.isWorkSession) {
            this.completedSessions++;
            this.stats.todayCompleted++;
            this.stats.totalSessions++;
            this.stats.totalTime += 25;
            
            // 检查成就
            this.checkAchievements();
            
            // 切换到休息状态
            this.isWorkSession = false;
            this.currentTime = this.completedSessions % 4 === 0 ? this.longBreakTime : this.breakTime;
            
            // 更新当前用户状态
            this.currentUser.status = 'resting';
            
            // 显示完成动画
            this.animateCompletion();
            
            // 播放提示音
            this.playNotificationSound();
            
        } else {
            // 切换回工作状态
            this.isWorkSession = true;
            this.sessionCount++;
            this.currentTime = this.workTime;
            
            // 更新当前用户状态
            this.currentUser.status = 'focusing';
        }
        
        this.btnText.textContent = '开始专注';
        this.startBtn.innerHTML = '<span id="btn-text">开始专注</span>';
        
        this.updateDisplay();
        this.renderGroupMembers();
        this.updateStats();
        this.saveStats();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.currentTime / 60);
        const seconds = this.currentTime % 60;
        this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // 更新状态显示
        const statusIndicator = this.timerStatus.querySelector('.status-indicator');
        const statusText = this.timerStatus.querySelector('span:last-child');
        
        if (this.isWorkSession) {
            statusIndicator.className = 'status-indicator status-focusing';
            statusText.textContent = '工作时间 - 保持专注';
            this.timerCircle.style.background = `conic-gradient(var(--tomato-red) ${(1 - this.currentTime / this.workTime) * 360}deg, #f0f0f0 ${(1 - this.currentTime / this.workTime) * 360}deg)`;
        } else {
            statusIndicator.className = 'status-indicator status-resting';
            statusText.textContent = '休息时间 - 放松一下';
            const totalBreakTime = this.completedSessions % 4 === 0 ? this.longBreakTime : this.breakTime;
            this.timerCircle.style.background = `conic-gradient(var(--mint-green) ${(1 - this.currentTime / totalBreakTime) * 360}deg, #f0f0f0 ${(1 - this.currentTime / totalBreakTime) * 360}deg)`;
        }
        
        this.timerSession.textContent = `第 ${this.sessionCount} 个番茄钟`;
    }
    
    updateStats() {
        document.getElementById('personal-today').textContent = `${this.stats.todayCompleted} 个`;
        document.getElementById('streak-count').textContent = `${this.stats.streak} 天`;
        document.getElementById('total-time').textContent = `${Math.floor(this.stats.totalTime / 60)} 小时`;
    }
    
    checkAchievements() {
        const achievements = [
            { id: 'first_pomodoro', name: '初次专注', description: '完成第一个番茄钟', condition: () => this.stats.totalSessions === 1 },
            { id: 'daily_5', name: '今日达人', description: '一天完成5个番茄钟', condition: () => this.stats.todayCompleted === 5 },
            { id: 'streak_7', name: '专注一周', description: '连续7天使用番茄钟', condition: () => this.stats.streak === 7 },
            { id: 'total_100', name: '百折不挠', description: '累计完成100个番茄钟', condition: () => this.stats.totalSessions === 100 }
        ];
        
        achievements.forEach(achievement => {
            if (achievement.condition() && !this.stats.achievements.includes(achievement.id)) {
                this.stats.achievements.push(achievement.id);
                this.showAchievementModal(achievement.name, achievement.description);
            }
        });
    }
    
    showAchievementModal(name, description) {
        const modal = document.getElementById('achievement-modal');
        const text = document.getElementById('achievement-text');
        text.textContent = description;
        modal.classList.remove('hidden');
        
        // 动画效果
        anime({
            targets: modal.querySelector('.bg-white'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 500,
            easing: 'easeOutElastic(1, .8)'
        });
    }
    
    closeAchievementModal() {
        const modal = document.getElementById('achievement-modal');
        modal.classList.add('hidden');
    }
    
    animateTimerStart() {
        anime({
            targets: this.timerCircle,
            scale: [1, 1.1, 1],
            duration: 600,
            easing: 'easeOutElastic(1, .8)'
        });
    }
    
    animateCompletion() {
        // 创建庆祝粒子效果
        this.createCelebrationParticles();
        
        // 计时器完成动画
        anime({
            targets: this.timerCircle,
            scale: [1, 1.2, 1],
            rotate: [0, 360],
            duration: 1000,
            easing: 'easeOutElastic(1, .8)'
        });
    }
    
    animateReset() {
        anime({
            targets: this.timerCircle,
            scale: [1, 0.9, 1],
            duration: 400,
            easing: 'easeOutQuad'
        });
    }
    
    createCelebrationParticles() {
        // 使用Matter.js创建粒子效果
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '50%';
        canvas.style.left = '50%';
        canvas.style.transform = 'translate(-50%, -50%)';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1000';
        canvas.width = 400;
        canvas.height = 400;
        
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        const particles = [];
        
        // 创建粒子
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height / 2,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                color: `hsl(${Math.random() * 60 + 340}, 70%, 60%)`,
                life: 1
            });
        }
        
        // 动画循环
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach((particle, index) => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.3; // 重力
                particle.life -= 0.02;
                
                ctx.globalAlpha = particle.life;
                ctx.fillStyle = particle.color;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, 5, 0, Math.PI * 2);
                ctx.fill();
                
                if (particle.life <= 0) {
                    particles.splice(index, 1);
                }
            });
            
            if (particles.length > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(canvas);
            }
        };
        
        animate();
    }
    
    initializeParticles() {
        // 使用p5.js创建背景粒子效果
        const sketch = (p) => {
            let particles = [];
            
            p.setup = () => {
                const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                canvas.parent('particles');
                
                // 创建粒子
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        size: p.random(2, 6),
                        alpha: p.random(0.1, 0.3)
                    });
                }
            };
            
            p.draw = () => {
                p.clear();
                
                particles.forEach(particle => {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // 边界检查
                    if (particle.x < 0 || particle.x > p.width) particle.vx *= -1;
                    if (particle.y < 0 || particle.y > p.height) particle.vy *= -1;
                    
                    // 绘制粒子
                    p.fill(231, 76, 60, particle.alpha * 255);
                    p.noStroke();
                    p.ellipse(particle.x, particle.y, particle.size);
                });
            };
            
            p.windowResized = () => {
                p.resizeCanvas(p.windowWidth, p.windowHeight);
            };
        };
        
        new p5(sketch);
    }
    
    playNotificationSound() {
        // 创建简单的提示音
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }
    
    loadStats() {
        const saved = localStorage.getItem('pomodoroStats');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            todayCompleted: 0,
            totalSessions: 0,
            totalTime: 0,
            streak: 0,
            achievements: []
        };
    }
    
    saveStats() {
        localStorage.setItem('pomodoroStats', JSON.stringify(this.stats));
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const app = new PomodoroTimer();
    
    // 添加页面可见性检测，防止后台时计时不准确
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && app.isRunning) {
            app.pauseTimer();
        }
    });
    
    // 添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});