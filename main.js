/**
 * 青心智护 - 主脚本
 */

// 移动端菜单切换
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // 平台标签页切换
    const platformTabs = document.querySelectorAll('.platform-tab');
    const platformContents = {
        overview: document.getElementById('overviewContent'),
        parent: document.getElementById('parentContent'),
        teacher: document.getElementById('teacherContent'),
        counselor: document.getElementById('counselorContent')
    };
    
    platformTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const platform = this.dataset.platform;
            
            // 更新标签状态
            platformTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 更新内容显示
            Object.keys(platformContents).forEach(key => {
                if (platformContents[key]) {
                    if (key === platform) {
                        platformContents[key].classList.remove('hidden');
                    } else {
                        platformContents[key].classList.add('hidden');
                    }
                }
            });
            
            // 重新渲染图表（如果切换到总览）
            if (platform === 'overview' && window.initCharts) {
                setTimeout(() => {
                    window.initCharts();
                }, 100);
            }
        });
    });
    
    // 卡片点击效果
    const cards = document.querySelectorAll('.cursor-pointer');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // 按钮涟漪效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size/2 + 'px';
            ripple.style.top = e.clientY - rect.top - size/2 + 'px';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // 添加涟漪动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 数字动画效果
function animateValue(element, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.round(start + range * easeProgress);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// 懒加载图表
let chartsInitialized = false;
const observerOptions = {
    threshold: 0.1,
    rootMargin: '100px'
};

const chartsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !chartsInitialized) {
            if (typeof initCharts === 'function') {
                initCharts();
                chartsInitialized = true;
            }
        }
    });
}, observerOptions);

// 监听图表容器
document.addEventListener('DOMContentLoaded', () => {
    const chartContainer = document.getElementById('trendChart');
    if (chartContainer) {
        chartsObserver.observe(chartContainer);
    }
});
