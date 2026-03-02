// ==================== 文化数据 ====================
const cultureData = [
    {
        id: 1,
        title: "京剧",
        desc: "中国五大戏曲剧种之首，融合了唱、念、做、打等多种表演艺术形式，被誉为东方歌剧。",
        category: "art",
        icon: "🎭",
        origin: "北京，清代中叶"
    },
    {
        id: 2,
        title: "剪纸",
        desc: "中国最古老的民间艺术之一，用剪刀或刻刀在纸上剪刻花纹，寓意吉祥如意。",
        category: "craft",
        icon: "✂️",
        origin: "汉代，全国各地"
    },
    {
        id: 3,
        title: "皮影戏",
        desc: "用兽皮或纸板做成的人物剪影，在灯光照射下进行表演的民间戏剧艺术。",
        category: "intangible",
        icon: "🎪",
        origin: "汉代，西北地区"
    },
    {
        id: 4,
        title: "端午节",
        desc: "农历五月初五，为纪念爱国诗人屈原而设立的节日，有赛龙舟、吃粽子等习俗。",
        category: "folk",
        icon: "🐉",
        origin: "春秋战国时期"
    },
    {
        id: 5,
        title: "中国书法",
        desc: "以汉字为载体，用毛笔书写的艺术，包含楷、行、草、隶、篆五种字体。",
        category: "art",
        icon: "✒️",
        origin: "商周时期"
    },
    {
        id: 6,
        title: "刺绣",
        desc: "用针线在织物上绣制图案的传统工艺，苏绣、湘绣、粤绣、蜀绣并称四大名绣。",
        category: "craft",
        icon: "🧵",
        origin: "春秋战国时期"
    },
    {
        id: 7,
        title: "昆曲",
        desc: "中国最古老的剧种之一，被誉为百戏之祖，曲词典雅、唱腔婉转。",
        category: "intangible",
        icon: "🎵",
        origin: "明代，江苏苏州"
    },
    {
        id: 8,
        title: "春节",
        desc: "农历新年，中国最重要的传统节日，贴春联、放鞭炮、拜年、吃饺子等。",
        category: "folk",
        icon: "🧧",
        origin: "上古时期"
    },
    {
        id: 9,
        title: "中国武术",
        desc: "包含拳术、器械等多种形式的体育项目，强调内外兼修、强身健体。",
        category: "intangible",
        icon: "🥋",
        origin: "上古时期"
    },
    {
        id: 10,
        title: "茶道",
        desc: "烹茶饮茶的艺术，融合礼仪、哲学、美学，体现了中国文化的和谐之美。",
        category: "folk",
        icon: "🍵",
        origin: "上古时期"
    },
    {
        id: 11,
        title: "泥塑",
        desc: "用泥土塑制人物、动物、器物等造型，常用于节庆装饰和民间艺术创作。",
        category: "craft",
        icon: "🗿",
        origin: "新石器时代"
    },
    {
        id: 12,
        title: "古琴艺术",
        desc: "中国最古老的弹拨乐器，音色清越，琴文化内涵丰富，是文人雅士修身养性的方式。",
        category: "intangible",
        icon: "🎸",
        origin: "商周时期"
    }
];

// ==================== 博物馆数据 ====================
const museumData = {
    ceramics: [
        { name: "青花瓷", dynasty: "元朝", icon: "🏺", desc: "中国陶瓷的代表性品种，蓝白相间，优雅素净。" },
        { name: "唐三彩", dynasty: "唐朝", icon: "🎨", desc: "唐代低温釉陶器，色彩绚丽，造型生动。" },
        { name: "汝窑", dynasty: "北宋", icon: "🫖", desc: "宋代五大名窑之首，釉色天青，如冰似玉。" },
        { name: "官窑", dynasty: "北宋", icon: "🍶", desc: "专为宫廷烧制的瓷器，工艺精湛，品质极佳。" }
    ],
    painting: [
        { name: "清明上河图", dynasty: "北宋", icon: "🖼️", desc: "张择端所绘，展现北宋都城汴京的繁华景象。" },
        { name: "富春山居图", dynasty: "元朝", icon: "🏔️", desc: "黄公望所作，中国山水画的巅峰之作。" },
        { name: "洛神赋图", dynasty: "东晋", icon: "👸", desc: "顾恺之根据曹植《洛神赋》所绘，线条流畅优美。" },
        { name: "韩熙载夜宴图", dynasty: "南唐", icon: "🎭", desc: "顾闳中所绘，生动再现贵族夜宴场景。" }
    ],
    bronze: [
        { name: "司母戊鼎", dynasty: "商朝", icon: "🔔", desc: "现存最大的青铜器，重达832.84公斤。" },
        { name: "四羊方尊", dynasty: "商朝", icon: "🐑", desc: "商代青铜重器，四角各有一羊头，造型独特。" },
        { name: "毛公鼎", dynasty: "西周", icon: "📜", desc: "西周晚期青铜器，铭文最长，史料价值极高。" },
        { name: "曾侯乙编钟", dynasty: "战国", icon: "🎵", desc: "中国最早的青铜乐器，音域宽广，音色优美。" }
    ],
    embroidery: [
        { name: "苏绣", dynasty: "春秋", icon: "🦋", desc: "以苏州为中心，图案秀丽，构思巧妙，绣工细致。" },
        { name: "湘绣", dynasty: "春秋", icon: "🐅", desc: "以长沙为中心，构图严谨，色彩鲜明。" },
        { name: "蜀绣", dynasty: "春秋", icon: "🐼", desc: "以成都为中心，针法严谨，片线光亮。" },
        { name: "粤绣", dynasty: "春秋", icon: "🐦", desc: "以广州为中心，色彩富丽，构图饱满。" }
    ],
    architecture: [
        { name: "故宫", dynasty: "明朝", icon: "🏛️", desc: "世界上现存规模最大的宫殿建筑群。" },
        { name: "天坛", dynasty: "明朝", icon: "⭕", desc: "明清两代皇帝祭天祈年的场所，建筑宏伟。" },
        { name: "莫高窟", dynasty: "前秦", icon: "🏯", desc: "世界文化遗产，壁画和雕塑艺术瑰宝。" },
        { name: "孔庙", dynasty: "明朝", icon: "📚", desc: "祭祀孔子的庙宇，是中国传统文化的象征。" }
    ]
};

// ==================== AI知识库 ====================
const aiKnowledgeBase = {
    "非物质文化遗产": "中国非物质文化遗产是指各族人民世代相传并视为其文化遗产组成部分的各种传统文化表现形式，包括口头传统、表演艺术、社会风俗、礼仪节庆、有关自然界和宇宙的知识和实践、传统手工艺技能等。截至2024年，中国入选联合国教科文组织非物质文化遗产名录的项目共有43项，位居世界第一。",
    "传统节日": "中国传统节日主要包括：春节（农历正月初一）、元宵节（正月十五）、龙抬头（二月初二）、清明节（公历4月5日前后）、端午节（五月初五）、七夕节（七月初七）、中元节（七月十五）、中秋节（八月十五）、重阳节（九月初九）、冬至节等。这些节日承载着丰富的文化内涵和民族记忆。",
    "丝绸之路": "丝绸之路是古代连接中国与中亚、西亚及地中海地区的贸易要道，因以丝绸贸易为主而得名。陆上丝绸之路起于西汉都城长安（今西安），经甘肃、新疆，到中亚、西亚，并联结地中海各国。海上丝绸之路则从广州、泉州、宁波等港口出发，通往东南亚、南亚、阿拉伯半岛等地。丝绸之路不仅是贸易通道，更是文化交流的桥梁。",
    "四大发明": "中国四大发明是指：造纸术（东汉蔡伦改进）、指南针（北宋）、火药（唐代）、活字印刷术（北宋毕昇）。这些发明对世界文明的发展产生了深远的影响，是中国古代科学技术的重要成就。",
    "书法流派": "中国书法主要有以下流派：1. 王羲之父子（晋代）- 代表作《兰亭序》，行书典范；2. 欧阳询（唐代）- 欧体，楷书大家；3. 颜真卿（唐代）- 颜体，笔力雄浑；4. 柳公权（唐代）- 柳体，骨力遒劲；5. 苏轼（宋代）- 宋四家之首，豪放飘逸。",
    "茶文化": "中国茶文化源远流长，包括茶叶的种植、制作、品饮等方面。主要茶类有绿茶（如龙井、碧螺春）、红茶（如祁门红茶）、乌龙茶（如铁观音、大红袍）、白茶（如白毫银针）、黑茶（如普洱茶）、黄茶（如君山银针）。茶道讲究'和、敬、清、寂'，体现了中国人对自然和谐之美的追求。"
};

// ==================== 内容创作模板 ====================
const createTemplates = {
    poem: (keyword) => `
        <div class="output-content poem-output">
            <p>${keyword}风起云飞扬，</p>
            <p>万里江山入梦长。</p>
            <p>古韵今声歌盛世，</p>
            <p>文化传承谱华章。</p>
            <div style="margin-top: 2rem; color: var(--text-secondary); font-size: 0.9rem;">
                <em>— AI以"${keyword}"为主题创作的七言绝句</em>
            </div>
        </div>
    `,
    story: (keyword) => `
        <div class="output-content">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">${keyword}的传说</h3>
            <p style="line-height: 2; text-indent: 2em;">
                很久很久以前，在中华大地上流传着许多关于${keyword}的动人故事。这些故事承载着先民们的智慧与情感，代代相传，成为传统文化的重要组成部分。
            </p>
            <p style="line-height: 2; text-indent: 2em;">
                古人们通过对${keyword}的描绘，表达了对美好生活的向往，对自然的敬畏，以及对道德品质的追求。这些传说不仅仅是神话，更是中华民族精神文化的基因密码。
            </p>
            <p style="line-height: 2; text-indent: 2em;">
                今天，我们继续传承这些故事，让${keyword}的文化内涵在新时代焕发出新的光彩，让更多人了解和热爱我们的传统文化。
            </p>
        </div>
    `,
    couplet: (keyword) => `
        <div class="output-content poem-output">
            <div style="font-size: 2rem; color: var(--primary-color); margin-bottom: 1rem;">
                <p>${keyword}迎春添喜气，</p>
                <p>文化传承谱新篇。</p>
            </div>
            <div style="font-size: 1.5rem; color: var(--secondary-color); margin: 1rem 0;">
                <p>—— AI创作春联</p>
            </div>
        </div>
    `,
    idiom: (keyword) => `
        <div class="output-content">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">"${keyword}" 成语解析</h3>
            <div style="background: var(--light-bg); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem;">
                <p><strong>释义：</strong>这是一个富有文化内涵的成语，承载着深厚的历史文化底蕴，体现了中华民族的智慧结晶。</p>
            </div>
            <div style="background: var(--light-bg); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem;">
                <p><strong>典故：</strong>该成语源自古代典籍或历史故事，经过千百年来的流传，已经成为汉语中不可或缺的表达方式。</p>
            </div>
            <div style="background: var(--light-bg); padding: 1.5rem; border-radius: 12px;">
                <p><strong>应用：</strong>在日常写作和口语中，可以用此成语来表达相关的含义，使语言更加生动、富有文采。</p>
            </div>
        </div>
    `
};

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCultureGrid();
    initMuseum();
    initCreateSection();
    initStatsAnimation();
});

// ==================== 导航 ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    // 导航点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // 滚动高亮导航
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== 文化展示 ====================
function initCultureGrid() {
    renderCultureGrid('all');

    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            renderCultureGrid(category);
        });
    });
}

function renderCultureGrid(category) {
    const grid = document.getElementById('cultureGrid');
    const filteredData = category === 'all'
        ? cultureData
        : cultureData.filter(item => item.category === category);

    grid.innerHTML = filteredData.map(item => `
        <div class="culture-card" onclick="showCultureDetail(${item.id})">
            <div class="culture-card-image">
                ${item.icon}
            </div>
            <div class="culture-card-content">
                <span class="culture-card-tag">${getCategoryName(item.category)}</span>
                <h3 class="culture-card-title">${item.title}</h3>
                <p class="culture-card-desc">${item.desc}</p>
                <div class="culture-card-origin">
                    <span>📍</span>
                    <span>${item.origin}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const names = {
        intangible: '非物质文化遗产',
        folk: '民俗风情',
        art: '传统艺术',
        craft: '传统工艺'
    };
    return names[category] || category;
}

function showCultureDetail(id) {
    const item = cultureData.find(d => d.id === id);
    if (item) {
        alert(`${item.title}\n\n${item.desc}\n\n起源：${item.origin}`);
    }
}

// ==================== 虚拟博物馆 ====================
function initMuseum() {
    renderMuseumHall('ceramics');

    const navItems = document.querySelectorAll('.museum-nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            const hall = item.getAttribute('data-hall');
            renderMuseumHall(hall);
        });
    });
}

function renderMuseumHall(hall) {
    const hallEl = document.getElementById('museumHall');
    const artifacts = museumData[hall] || [];

    hallEl.innerHTML = artifacts.map(item => `
        <div class="artifact-card">
            <div class="artifact-image">
                ${item.icon}
            </div>
            <div class="artifact-info">
                <h3 class="artifact-name">${item.name}</h3>
                <p class="artifact-dynasty">${item.dynasty}</p>
                <p class="artifact-desc">${item.desc}</p>
            </div>
        </div>
    `).join('');
}

// ==================== AI问答 ====================
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendSuggestion(question) {
    document.getElementById('chatInput').value = question;
    sendMessage();
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    addMessage(message, 'user');
    input.value = '';

    // 模拟AI回复
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'ai');
    }, 500);
}

function addMessage(content, type) {
    const messagesEl = document.getElementById('chatMessages');
    const avatar = type === 'ai' ? '🤖' : '👤';

    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}-message`;
    messageEl.innerHTML = `
        <div class="message-avatar ${type}">${avatar}</div>
        <div class="message-content">${content}</div>
    `;

    messagesEl.appendChild(messageEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

function generateAIResponse(question) {
    // 简单的关键词匹配
    for (const [keyword, answer] of Object.entries(aiKnowledgeBase)) {
        if (question.includes(keyword) || keyword.includes(question)) {
            return answer;
        }
    }

    // 默认回复
    const defaultResponses = [
        "这是一个很好的问题！传统文化博大精深，您可以询问关于非物质文化遗产、传统节日、丝绸之路、四大发明等话题。",
        "我正在努力学习中，您可以尝试问我关于中国传统文化、艺术、民俗等方面的问题。",
        "感谢您的提问！中国的文化瑰宝浩如烟海，您可以具体询问某一方面，如书法、戏曲、诗词等。",
        "这个问题很有趣！我可以帮您解答关于中国传统文化的问题，例如传统节日、非物质文化遗产等。"
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ==================== 内容创作 ====================
let currentCreateType = 'poem';

function initCreateSection() {
    const createCards = document.querySelectorAll('.create-card');
    createCards.forEach(card => {
        card.addEventListener('click', () => {
            createCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentCreateType = card.getAttribute('data-type');
        });
    });
}

function generateContent() {
    const input = document.getElementById('createInput');
    const keyword = input.value.trim() || '文化';
    const output = document.getElementById('createOutput');

    // 显示加载状态
    output.innerHTML = `
        <div class="output-placeholder">
            <span class="placeholder-icon" style="animation: spin 1s linear infinite;">⏳</span>
            <p>AI正在创作中...</p>
        </div>
    `;

    // 模拟AI生成
    setTimeout(() => {
        const template = createTemplates[currentCreateType];
        output.innerHTML = template(keyword);
    }, 1000);
}

// ==================== 统计数字动画 ====================
function initStatsAnimation() {
    const stats = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 30);
}

// ==================== 工具函数 ====================
// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
