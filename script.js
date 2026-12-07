const questions = [
    { q: "終於迎來週末假期，你理想中的充電方式是？", a: [ { text: "約朋友去打卡咖啡廳、市集狂歡聚會", type: "E" }, { text: "窩在家看劇、追漫或獨自享受安靜的下午茶", type: "I" } ] },
    { q: "去一家沒去過的高評價甜點店，你會怎麼點餐？", a: [ { text: "選招牌經典款或店長推薦，最穩不踩雷", type: "S" }, { text: "點名稱神秘、擺盤特別的季節限定創新款", type: "N" } ] },
    { q: "朋友遇到煩心事找你傾訴，你的第一反應是？", a: [ { text: "幫他理性分析原因，提供具體的解決建議", type: "T" }, { text: "先抱抱他、安撫情緒，給予真誠的同理與關懷", type: "F" } ] },
    { q: "計畫一趟三天的輕旅行，你的行前準備是？", a: [ { text: "做精美的行程規畫，連時間、交通都查好", type: "J" }, { text: "訂好住宿就出發，景點等到現場再隨心決定", type: "P" } ] },
    { q: "在夜市或美食街看到大排長龍的爆款糕點，你會？", a: [ { text: "拉著朋友一起排隊，邊聊天邊享受熱鬧氛圍", type: "E" }, { text: "想到要跟人擠就頭痛，寧願改買隔壁免排隊的", type: "I" } ] },
    { q: "逛家居文創雜貨店時，最吸引你注意的商品是？", a: [ { text: "極具實用性、質感紮實的日用品（如馬克杯）", type: "S" }, { text: "富有藝術感、造型獨特的小擺飾或氣氛燈", type: "N" } ] },
    { q: "跟朋友聚餐結帳發現店家算錯金額，你會？", a: [ { text: "直接拿著明細找店家核對清楚，一毛不差", type: "T" }, { text: "只要金額差不大，就不想打擾大家的好興致", type: "F" } ] },
    { q: "你的房間或個人桌子通常呈現什麼狀態？", a: [ { text: "物品各有歸位、井然有序，有自己的一套秩序", type: "J" }, { text: "隨性擺放，雖然看起來有點亂但自己找得到", type: "P" } ] },
    { q: "收到一份精美驚喜的傳統禮盒時，你的第一反應是？", a: [ { text: "開心地拍限動發社群，跟大家分享這份喜悅", type: "E" }, { text: "內心感到溫暖，默默拍下留念並私訊謝謝對方", type: "I" } ] },
    { q: "挑選生活用品或衣服時，你最看重？", a: [ { text: "材質耐用度、CP 值與實際功能", type: "S" }, { text: "整體設計概念、氛圍感與獨特品味", type: "N" } ] },
    { q: "當親朋好友之間發生摩擦爭執，你會？", a: [ { text: "站在中立立場分析誰對誰錯，講道理", type: "T" }, { text: "扮演緩和劑，溫柔協調大家的感受與情緒", type: "F" } ] },
    { q: "對於生活中的日常行程（如健身、作息），你習慣？", a: [ { text: "制定規律的打卡計畫，按時執行", type: "J" }, { text: "看當天的心情與狀態，彈性調整隨興而為", type: "P" } ] }
];

const pastries = {
    "INTJ": { name: "無麩質巴斯克乳酪米蛋糕", tag: "跨界美學自律家", desc: "你挑點心既想試新奇跨界又重成分原則，高開放與自律者最愛米食配乳酪的無麩質輕盈感。", item: "降噪耳機 & 沉香香氛", perf: "95%", g1Name: "蘋果酥", g1Mbti: "ENFP", g2Name: "棗泥核桃糕", g2Mbti: "INTP", prod: "舊振南 無麩質巴斯克乳酪米蛋糕", prodDesc: "傳統米食與濃郁乳酪的跨界之作，輕盈無負擔", link: "https://minxuniv-design.github.io/hhh/" },
    "INTP": { name: "棗泥核桃糕", tag: "深沉內斂思考者", desc: "冷靜愛深思的你偏愛能補腦的厚實原味，醇厚棗泥搭香脆核桃越嚼越有層次，最適合獨處沉澱。", item: "邏輯益智拼圖", perf: "88%", g1Name: "烏魚子起司煎餅", g1Mbti: "ENTJ", g2Name: "無麩質巴斯克乳酪米蛋糕", g2Mbti: "INTJ", prod: "舊振南 棗泥核桃糕", prodDesc: "慢火熬煮醇厚棗泥包裹核桃香，深沉耐人尋味", link: "https://minxuniv-design.github.io/hhh/" },
    "ENTJ": { name: "烏魚子起司煎餅", tag: "大膽破框探險家", desc: "自帶氣場又愛突破的你對強烈感官對比最敏銳，台式烏魚子鹹鮮撞濃郁起司，一拿出來就是全場焦點。", item: "精緻皮革萬用手帳", perf: "98%", g1Name: "棗泥核桃糕", g1Mbti: "INTP", g2Name: "蘋果酥", g2Mbti: "INFP", prod: "舊振南 烏魚子起司煎餅", prodDesc: "台式鹹鮮海味遇上濃郁起司，大膽破框的話題首選", link: "https://minxuniv-design.github.io/hhh/" },
    "ENTP": { name: "烏魚子起司煎餅", tag: "大膽破框探險家", desc: "討厭無聊安全牌的你對新奇混搭毫無招架之力，鹹香烏魚子搭酥脆起司煎餅，每一口都是驚喜。", item: "百變手繪筆記本", perf: "75%", g1Name: "四季糕禮盒", g1Mbti: "INFJ", g2Name: "平安龜造型鳳梨酥", g2Mbti: "ENFJ", prod: "舊振南 烏魚子起司煎餅", prodDesc: "鹹甜交織的酥脆衝擊，專治無聊味蕾的驚喜之作", link: "https://minxuniv-design.github.io/hhh/" },
    "INFJ": { name: "四季糕禮盒", tag: "儀式感生活美學家", desc: "重秩序與美感的你把吃點心當日常儀式，內向細膩者偏愛溫潤小巧的規律風味，四時糕點最適合配茶慢品。", item: "手作暖心陶杯", perf: "92%", g1Name: "烏魚子起司煎餅", g1Mbti: "ENTP", g2Name: "蘋果酥", g2Mbti: "ENFP", prod: "舊振南 四季糕禮盒（杏仁/芝麻/綠豆/梅子）", prodDesc: "四時風味化作精緻小糕點，陪你享受靜心午茶", link: "https://minxuniv-design.github.io/hhh/" },
    "INFP": { name: "蘋果酥", tag: "清新果香浪漫派", desc: "感受細膩的你挑甜點看重浪漫氛圍，高開放與情感豐富者易被柔和果香觸動，酥鬆皮搭微酸甜蘋果餡溫柔剛好。", item: "彩色手繪日誌本", perf: "82%", g1Name: "平安龜造型鳳梨酥", g1Mbti: "ENFJ", g2Name: "烏魚子起司煎餅", g2Mbti: "ENTJ", prod: "舊振南 蘋果酥", prodDesc: "清甜果香融入酥鬆餅皮，像替平凡午後點亮暖燈", link: "https://minxuniv-design.github.io/hhh/" },
    "ENFJ": { name: "平安龜造型鳳梨酥", tag: "暖心祝福故事家", desc: "擅長傳遞溫暖的你最看重心意與故事，高親和與高開放者對祝福寓意格外有感，平安龜造型送禮自用都暖心。", item: "手作保溫杯", perf: "89%", g1Name: "蘋果酥", g1Mbti: "INFP", g2Name: "太陽餅", g2Mbti: "ISFP", prod: "舊振南 平安龜造型鳳梨酥", prodDesc: "承載平安祝福寓意的造型鳳梨酥，送禮自用都暖心", link: "https://minxuniv-design.github.io/hhh/" },
    "ENFP": { name: "蘋果酥", tag: "清新果香浪漫派", desc: "充滿好奇心的快樂製造機愛帶點小巧思的風味，樂觀且喜新者對輕盈果香特別著迷，酸甜層次讓人心情變好。", item: "復古拍立得相機", perf: "70%", g1Name: "無麩質巴斯克乳酪米蛋糕", g1Mbti: "INTJ", g2Name: "四季糕禮盒", g2Mbti: "INFJ", prod: "舊振南 蘋果酥", prodDesc: "酸甜果香與酥鬆奶香交織，為日常增添清新亮點", link: "https://minxuniv-design.github.io/hhh/" },
    "ISTJ": { name: "鳳梨酥", tag: "黃金比例務實派", desc: "重可靠度與真材實料的你討厭花俏噱頭，高盡責與實感者偏愛穩定經典，酸甜平衡與醇厚奶香是滿分安全牌。", item: "精準計時鬧鐘", perf: "99%", g1Name: "4種粩類", g1Mbti: "ESFP", g2Name: "醬燒小米香", g2Mbti: "ESTP", prod: "舊振南 鳳梨酥", prodDesc: "酸甜黃金比例與醇厚奶香，最經典穩妥的實力派", link: "https://minxuniv-design.github.io/hhh/" },
    "ISFJ": { name: "綠豆椪", tag: "經典靈魂安定劑", desc: "念舊重感情的你懂得從熟悉事物找回平靜，內向實感者易被經典古早味療癒，綿密綠豆沙搭多層次酥皮最安心。", item: "溫熱舒壓眼罩", perf: "90%", g1Name: "醬燒小米香", g1Mbti: "ESTP", g2Name: "核桃杏香酥", g2Mbti: "ESTJ", prod: "舊振南 綠豆椪", prodDesc: "百年手工揉製多層次酥皮，還原最純粹的經典滋味", link: "https://minxuniv-design.github.io/hhh/" },
    "ESTJ": { name: "核桃杏香酥", tag: "俐落堅果理性派", desc: "講究邏輯與效率的你吃點心重不甜膩與不黏牙，理性自律者青睞結構分明的風味，核桃杏仁香酥是專注高效補給。", item: "多功能高效計算機", perf: "96%", g1Name: "太陽餅", g1Mbti: "ISFP", g2Name: "綠豆椪", g2Mbti: "ISFJ", prod: "舊振南 核桃杏香酥", prodDesc: "核桃與杏仁香氣俐落分明，香酥不甜膩的高質感點心", link: "https://minxuniv-design.github.io/hhh/" },
    "ESFJ": { name: "杏仁牛軋糖", tag: "暖心社交分享家", desc: "熱情好相處的你覺得美食要一起吃才香，甜食與高親和力相關，外向者愛拿來分享拉近距離，小顆裝最方便。", item: "分享包風味茶包", perf: "87%", g1Name: "核桃杏香酥", g1Mbti: "ISTP", g2Name: "綠豆椪", g2Mbti: "ISFJ", prod: "舊振南 杏仁牛軋糖", prodDesc: "香醇奶香包裹酥脆杏仁，獨立包裝最適合隨手分享", link: "https://minxuniv-design.github.io/hhh/" },
    "ISTP": { name: "核桃杏香酥", tag: "俐落堅果理性派", desc: "冷靜務實的實力派只看真材實料與乾脆口感，理性實作者偏愛天然堅果香氣，核桃杏香酥脆而不膩正合胃口。", item: "多功能工具組", perf: "85%", g1Name: "杏仁牛軋糖", g1Mbti: "ESFJ", g2Name: "核桃杏香酥", g2Mbti: "ESTJ", prod: "舊振南 核桃杏香酥", prodDesc: "飽滿堅果香氣與乾脆酥鬆口感，硬核實力派首選", link: "https://minxuniv-design.github.io/hhh/" },
    "ISFP": { name: "太陽餅", tag: "慢活午後療癒系", desc: "隨性享受留白的你不喜繁瑣規則，內向隨性者偏愛能帶來鬆弛感的古早味，酥香外皮配溫潤麥芽餡最適合放空。", item: "天然精油擴香", perf: "80%", g1Name: "核桃杏香酥", g1Mbti: "ESTJ", g2Name: "平安龜造型鳳梨酥", g2Mbti: "ENFJ", prod: "舊振南 太陽餅", prodDesc: "酥香多層次外皮與溫潤麥芽餡，午後放空療癒良伴", link: "https://minxuniv-design.github.io/hhh/" },
    "ESTP": { name: "醬燒小米香", tag: "鹹香涮嘴派對咖", desc: "行動力滿點又愛即時享樂的你偏愛熱鬧零嘴，外向求刺激者對鹹香酥脆特別有感，醬燒小米香越吃越涮嘴。", item: "運動智能手環", perf: "78%", g1Name: "綠豆椪", g1Mbti: "ISFJ", g2Name: "鳳梨酥", g2Mbti: "ISTJ", prod: "舊振南 醬燒小米香", prodDesc: "鹹香醬燒風味搭配輕脆口感，聚會追劇越吃越涮嘴", link: "https://minxuniv-design.github.io/hhh/" },
    "ESFP": { name: "4種粩類", tag: "隨性百變甜心派", desc: "跟著心情走的派對靈魂不愛單一選擇，甜食連結溫暖親和力，隨性者更愛自由挑，花生杏仁芝麻莓果一次滿足。", item: "便攜藍牙音響", perf: "65%", g1Name: "鳳梨酥", g1Mbti: "ISTJ", g2Name: "杏仁牛軋糖", g2Mbti: "ESFJ", prod: "舊振南 4種粩類（花生/杏仁/芝麻/莓果）", prodDesc: "集結四種香甜酥軟風味，隨心所欲享受百變甜蜜", link: "https://minxuniv-design.github.io/hhh/" }
};

let currentQ = 0;
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

function startQuiz() {
    currentQ = 0;
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    showScreen('quiz-screen');
    renderQuestion();
}

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function renderQuestion() {
    const q = questions[currentQ];
    document.getElementById('question-num').innerText = `QUESTION ${String(currentQ + 1).padStart(2, '0')}`;
    document.getElementById('question-text').innerText = q.q;
    
    const progressPercent = Math.round((currentQ / questions.length) * 100);
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.a.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        btn.onclick = () => handleAnswer(opt.type);
        container.appendChild(btn);
    });
}

function handleAnswer(type) {
    if (scores.hasOwnProperty(type)) {
        scores[type]++;
    }
    currentQ++;
    if (currentQ < questions.length) {
        renderQuestion();
    } else {
        document.getElementById('progress-fill').style.width = '100%';
        showResult();
    }
}

function showResult() {
    const mbti = 
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');

    const p = pastries[mbti] || pastries['ENFP'];

    document.getElementById('res-mbti').innerText = mbti;
    document.getElementById('res-title').innerText = p.name;
    document.getElementById('res-tagline').innerText = p.tag;
    document.getElementById('res-perfection').innerText = p.perf;
    document.getElementById('res-item').innerText = p.item;
    document.getElementById('res-desc').innerText = p.desc;
    
    document.getElementById('res-good-1-name').innerText = p.g1Name;
    document.getElementById('res-good-1-mbti').innerText = p.g1Mbti;
    document.getElementById('res-good-2-name').innerText = p.g2Name;
    document.getElementById('res-good-2-mbti').innerText = p.g2Mbti;

    document.getElementById('res-product-name').innerText = p.prod;
    document.getElementById('res-product-desc').innerText = p.prodDesc;
    
    const buyBtn = document.getElementById('res-buy-link');
    if (buyBtn) {
        buyBtn.href = "https://minxuniv-design.github.io/nnn/";
    }

    renderSvgIcon();
    showScreen('result-screen');
    renderChart();
}

function renderSvgIcon() {
    const iconContainer = document.getElementById('res-svg');
    if (iconContainer) {
        iconContainer.innerHTML = `
            <svg viewBox="0 0 100 100" width="80" height="80">
                <rect x="20" y="25" width="60" height="50" rx="10" fill="#E65C40" stroke="#5C3D2E" stroke-width="3"/>
                <rect x="25" y="20" width="50" height="10" rx="4" fill="#F6D55C" stroke="#5C3D2E" stroke-width="2"/>
                <circle cx="38" cy="45" r="3" fill="#FFF"/>
                <circle cx="62" cy="45" r="3" fill="#FFF"/>
                <path d="M 43 55 Q 50 62 57 55" stroke="#FFF" stroke-width="2" fill="none"/>
            </svg>
        `;
    }
}

function renderChart() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    if (window.myRadarChart) {
        window.myRadarChart.destroy();
    }

    const calcRate = (val) => Math.round((val / 3) * 100);

    window.myRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['社交 (E)', '直覺 (N)', '情感 (F)', '彈性 (P)', '內向 (I)', '實務 (S)', '邏輯 (T)', '嚴謹 (J)'],
            datasets: [{
                label: '性格特質分析',
                data: [
                    calcRate(scores.E),
                    calcRate(scores.N),
                    calcRate(scores.F),
                    calcRate(scores.P),
                    calcRate(scores.I),
                    calcRate(scores.S),
                    calcRate(scores.T),
                    calcRate(scores.J)
                ],
                backgroundColor: 'rgba(230, 92, 64, 0.25)',
                borderColor: '#E65C40',
                borderWidth: 2,
                pointBackgroundColor: '#5C3D2E',
                pointBorderColor: '#FFF',
                pointHoverBackgroundColor: '#FFF',
                pointHoverBorderColor: '#E65C40'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: '#E8D5C4' },
                    grid: { color: '#E8D5C4' },
                    pointLabels: { 
                        font: { size: 11, weight: 'bold' }, 
                        color: '#5C3D2E' 
                    },
                    ticks: { display: false },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: { 
                legend: { display: false } 
            }
        }
    });
}

function restartQuiz() {
    showScreen('start-screen');
}

