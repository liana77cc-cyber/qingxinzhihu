/**
 * 青心智护 - 图表脚本
 */

// 图表主题配置
const chartTheme = {
    color: ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'],
    backgroundColor: 'transparent',
    textStyle: {
        fontFamily: 'system-ui, -apple-system, sans-serif'
    }
};

// 初始化所有图表
function initCharts() {
    initTrendChart();
    initStatusChart();
    initGradeChart();
    initProblemChart();
}

// 月度测评趋势图
function initTrendChart() {
    const chartDom = document.getElementById('trendChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            textStyle: {
                color: '#1F2937'
            }
        },
        legend: {
            data: ['测评次数', '关注人数'],
            bottom: 0,
            textStyle: {
                color: '#6B7280'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '15%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月'],
            axisLine: {
                lineStyle: {
                    color: '#E5E7EB'
                }
            },
            axisLabel: {
                color: '#6B7280'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    color: '#F3F4F6'
                }
            },
            axisLabel: {
                color: '#6B7280'
            }
        },
        series: [
            {
                name: '测评次数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                lineStyle: {
                    width: 3,
                    color: '#4F46E5'
                },
                itemStyle: {
                    color: '#4F46E5'
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(79, 70, 229, 0.3)' },
                        { offset: 1, color: 'rgba(79, 70, 229, 0.05)' }
                    ])
                },
                data: [120, 135, 158, 189, 210, 256, 298]
            },
            {
                name: '关注人数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                lineStyle: {
                    width: 3,
                    color: '#10B981'
                },
                itemStyle: {
                    color: '#10B981'
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },
                        { offset: 1, color: 'rgba(16, 185, 129, 0.05)' }
                    ])
                },
                data: [15, 18, 22, 20, 25, 28, 23]
            }
        ]
    };
    
    myChart.setOption(option);
    
    // 响应式
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

// 心理健康状态分布图
function initStatusChart() {
    const chartDom = document.getElementById('statusChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            textStyle: {
                color: '#1F2937'
            },
            formatter: '{b}: {c}人 ({d}%)'
        },
        legend: {
            orient: 'vertical',
            right: '10%',
            top: 'center',
            textStyle: {
                color: '#6B7280'
            }
        },
        series: [
            {
                name: '心理健康状态',
                type: 'pie',
                radius: ['45%', '75%'],
                center: ['35%', '50%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 8,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 18,
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    { value: 895, name: '良好', itemStyle: { color: '#10B981' } },
                    { value: 268, name: '正常', itemStyle: { color: '#3B82F6' } },
                    { value: 68, name: '轻度关注', itemStyle: { color: '#F59E0B' } },
                    { value: 27, name: '需关注', itemStyle: { color: '#EF4444' } }
                ]
            }
        ]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

// 年级分布图
function initGradeChart() {
    const chartDom = document.getElementById('gradeChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            textStyle: {
                color: '#1F2937'
            },
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'],
            axisLine: {
                lineStyle: {
                    color: '#E5E7EB'
                }
            },
            axisLabel: {
                color: '#6B7280',
                fontSize: 11
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    color: '#F3F4F6'
                }
            },
            axisLabel: {
                color: '#6B7280'
            }
        },
        series: [
            {
                name: '学生人数',
                type: 'bar',
                barWidth: '50%',
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#4F46E5' },
                        { offset: 1, color: '#818CF8' }
                    ])
                },
                data: [198, 215, 235, 210, 225, 175]
            }
        ]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

// 问题类型分布图
function initProblemChart() {
    const chartDom = document.getElementById('problemChart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            textStyle: {
                color: '#1F2937'
            },
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            axisLine: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    color: '#F3F4F6'
                }
            },
            axisLabel: {
                color: '#6B7280'
            }
        },
        yAxis: {
            type: 'category',
            data: ['学习压力', '情绪问题', '人际交往', '自我认知', '亲子关系', '其他'],
            axisLine: {
                lineStyle: {
                    color: '#E5E7EB'
                }
            },
            axisLabel: {
                color: '#6B7280',
                fontSize: 11
            }
        },
        series: [
            {
                name: '问题数量',
                type: 'bar',
                barWidth: '60%',
                itemStyle: {
                    borderRadius: [0, 6, 6, 0],
                    color: function(params) {
                        const colors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];
                        return colors[params.dataIndex];
                    }
                },
                data: [125, 98, 76, 54, 43, 28]
            }
        ]
    };
    
    myChart.setOption(option);
    
    window.addEventListener('resize', () => {
        myChart.resize();
    });
}

// 页面加载完成后初始化图表
document.addEventListener('DOMContentLoaded', function() {
    // 延迟初始化以确保DOM完全加载
    setTimeout(() => {
        if (typeof echarts !== 'undefined') {
            initCharts();
        }
    }, 500);
});

// 导出初始化函数供外部调用
window.initCharts = initCharts;
