document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const inputPanel = document.getElementById('input-panel');
    const loadingPanel = document.getElementById('loading-panel');
    const resultPanel = document.getElementById('result-panel');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resetBtn = document.getElementById('reset-btn');
    const fileInput = document.getElementById('file-input');
    const dropZone = document.getElementById('drop-zone');
    const textInput = document.getElementById('text-input');

    // Chart Instance
    let oceanChart = null;

    // File Drop UI
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            updateDropZoneUI();
        }
    });

    fileInput.addEventListener('change', updateDropZoneUI);

    function updateDropZoneUI() {
        if (fileInput.files.length > 0) {
            dropZone.querySelector('h3').textContent = `已选择 ${fileInput.files.length} 张图片`;
            dropZone.querySelector('.upload-icon').className = 'ph ph-check-circle upload-icon';
            dropZone.querySelector('.upload-icon').style.color = 'var(--success-color)';
        }
    }

    // Analyze Button Click
    analyzeBtn.addEventListener('click', () => {
        const text = textInput.value.trim();
        const files = fileInput.files.length;

        if (text === '' && files === 0) {
            alert('请上传朋友圈截图或直接输入文案！');
            return;
        }

        startAnalysis();
    });

    // Reset Button Click
    resetBtn.addEventListener('click', () => {
        resultPanel.classList.add('hidden');
        inputPanel.classList.remove('hidden');

        // Reset Inputs
        fileInput.value = '';
        textInput.value = '';
        dropZone.querySelector('h3').textContent = '点击或拖拽上传截图';
        dropZone.querySelector('.upload-icon').className = 'ph ph-upload-simple upload-icon';
        dropZone.querySelector('.upload-icon').style.color = 'var(--text-secondary)';
    });

    // Mock Analysis Process
    function startAnalysis() {
        inputPanel.classList.add('hidden');
        loadingPanel.classList.remove('hidden');

        const steps = document.querySelectorAll('#loading-steps li');
        const progressBar = document.getElementById('progress-bar');

        // Reset steps
        steps.forEach(step => {
            step.className = 'pending';
        });
        progressBar.style.width = '0%';

        let currentStep = 0;

        const processStep = () => {
            if (currentStep > 0) {
                steps[currentStep - 1].className = 'done';
            }

            if (currentStep < steps.length) {
                steps[currentStep].className = 'active';
                progressBar.style.width = `${(currentStep + 1) * 25}%`;
                currentStep++;

                // Random delay between 800ms to 1500ms for realistic AI feel
                setTimeout(processStep, Math.random() * 700 + 800);
            } else {
                setTimeout(showResults, 500);
            }
        };

        // Start process
        processStep();
    }

    // Generate & Show Results
    function showResults() {
        loadingPanel.classList.add('hidden');
        resultPanel.classList.remove('hidden');
        generateMockData();
    }

    function generateMockData() {
        // Choose one of predefined personas randomly
        const personas = [
            {
                tags: ["精致主义", "重视情绪价值", "社交活跃", "乐于尝鲜"],
                summary: "该客户展现出强烈的<strong>「精致悦己」</strong>特质。高频分享生活方式（咖啡、展览、旅行），对审美有较高要求。在大五人格中表现出极高的<strong>开放性(O)</strong>和<strong>外向性(E)</strong>。决策感性，容易被高颜值、有故事感的产品或服务打动。",
                ocean: [85, 55, 78, 80, 45], // Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism
                prefs: [
                    { icon: 'ph-coffee', title: '小资消费倾向', desc: '偏好精品咖啡、轻奢品牌，愿意为品牌溢价和环境买单。' },
                    { icon: 'ph-camera', title: '视觉驱动', desc: '容易被视觉冲击力强的海报、包装吸引。' }
                ],
                strategy: [
                    { title: '提供情绪价值', desc: '沟通时多夸赞其品味，使用"审美在线"、"非常契合您的气质"等词汇。' },
                    { title: '切入话题', desc: '从最近的展览、网红打卡地、新开的精品店作为破冰话题。' },
                    { title: '成交流程', desc: '弱化数据和参数说教，强化场景描绘和最终带来的情感体验，产品展示需精美。' }
                ]
            },
            {
                tags: ["务实高效", "逻辑驱动", "家庭导向", "规划感强"],
                summary: "该客户属于典型的<strong>「务实理智派」</strong>。朋友圈内容较少，多为工作成就、行业见解或家庭日常。大五人格中<strong>尽责性(C)</strong>极高，做事有计划。不易受冲动情绪影响，看重产品的实际效用、性价比和背书。",
                ocean: [45, 92, 50, 75, 30],
                prefs: [
                    { icon: 'ph-chart-line-up', title: '数据与ROI看重', desc: '比起炫酷的概念，更在意数据支撑和实际收益。' },
                    { icon: 'ph-shield-check', title: '风险厌恶', desc: '偏好成熟品牌，看重售后保障和权威认证。' }
                ],
                strategy: [
                    { title: '直入主题', desc: '沟通要高效专业，避免过度寒暄，直接给出逻辑清晰的方案。' },
                    { title: '准备详实资料', desc: '使用对比表格、行业报告、客户案例等硬核素材辅助说明。' },
                    { title: '成交流程', desc: '引导其参与计算ROI，提供"试用"或"低风险体验"打消疑虑，强调长期价值。' }
                ]
            },
            {
                tags: ["压力略大", "寻求认同", "文艺青年", "夜猫子"],
                summary: "该客户近期呈现出<strong>「高压需释放」</strong>的状态。常在深夜发emo文案或小众音乐，随后可能删除（仅留3天可见）。大五人格中<strong>神经质(N)</strong>偏高，情绪波动稍大。内心细腻，渴望被真正理解和倾听。",
                ocean: [70, 40, 35, 60, 85],
                prefs: [
                    { icon: 'ph-moon', title: '夜间活跃', desc: '深夜是其防备心最低、最容易共情的时段。' },
                    { icon: 'ph-game-controller', title: '解压消费', desc: '容易为能提供短暂逃离感、治愈感的产品买单（如盲盒、宠物用品、心理疗愈）。' }
                ],
                strategy: [
                    { title: '倾听者角色', desc: '先做朋友，多倾听少推销。适时给予真诚的情感共鸣和安慰。' },
                    { title: '切入话题', desc: '从分享一首小众轻柔音乐、推荐一本治愈系书籍开始。' },
                    { title: '成交流程', desc: '推销过程要极其软性，包装成"这个小东西希望能带给你一些温暖"的礼物概念。' }
                ]
            }
        ];

        // Pick random persona
        const p = personas[Math.floor(Math.random() * personas.length)];

        // 1. Render Tags
        const tagsContainer = document.getElementById('trait-tags');
        tagsContainer.innerHTML = '';
        p.tags.forEach((tag, index) => {
            const span = document.createElement('span');
            span.className = index < 2 ? 'tag tag-highlight' : 'tag tag-normal';
            span.textContent = tag;
            tagsContainer.appendChild(span);
        });

        // 2. Render Summary
        document.getElementById('ai-summary').innerHTML = p.summary;

        // 3. Render Chart
        renderChart(p.ocean);

        // 4. Render Preferences
        const prefList = document.getElementById('pref-list');
        prefList.innerHTML = '';
        p.prefs.forEach(pref => {
            const li = document.createElement('li');
            li.innerHTML = `
                <i class="ph ${pref.icon} pref-icon"></i>
                <div class="pref-content">
                    <h4>${pref.title}</h4>
                    <p>${pref.desc}</p>
                </div>
            `;
            prefList.appendChild(li);
        });

        // 5. Render Strategy
        const stratContainer = document.getElementById('strategy-content');
        stratContainer.innerHTML = '';
        p.strategy.forEach((strat, index) => {
            const isLast = index === p.strategy.length - 1;
            const item = document.createElement('div');
            item.className = 'strategy-item';
            item.innerHTML = `
                <div class="stepper">
                    <div class="step-number">${index + 1}</div>
                    ${!isLast ? '<div class="step-line"></div>' : ''}
                </div>
                <div class="strategy-text">
                    <h4>${strat.title}</h4>
                    <p>${strat.desc}</p>
                </div>
            `;
            stratContainer.appendChild(item);
        });
    }

    function renderChart(data) {
        const ctx = document.getElementById('ocean-chart').getContext('2d');

        if (oceanChart) {
            oceanChart.destroy();
        }

        Chart.defaults.color = '#94a3b8';
        Chart.defaults.font.family = 'Inter';

        oceanChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['开放性 (O)', '尽责性 (C)', '外向性 (E)', '宜人性 (A)', '神经质 (N)'],
                datasets: [{
                    label: '人格得分',
                    data: data,
                    backgroundColor: 'rgba(168, 85, 247, 0.2)',
                    borderColor: 'rgba(168, 85, 247, 1)',
                    pointBackgroundColor: 'rgba(236, 72, 153, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(236, 72, 153, 1)',
                    borderWidth: 2,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: '#e2e8f0',
                            font: {
                                size: 12
                            }
                        },
                        ticks: {
                            display: false,
                            min: 0,
                            max: 100
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
});
