/* =========================================
   [1] 데이터: 난이도별 미션 목록
   ========================================= */
const missionDatabase = {
    level1: { 
        msg: "아직은 휴식이 필요해요. 아주 작은 움직임부터 시작해봐요.",
        morning: [
            { icon: "👀", title: "눈 뜨자마자 기지개 켜기", desc: "이불 속에서 팔만 뻗어도 성공이에요.", point: 5 },
            { icon: "💧", title: "물 반 컵 마시기", desc: "자는 동안 마른 목을 축여주세요.", point: 5 },
            { icon: "🪟", title: "창문 5cm 열기", desc: "바깥 공기를 방 안으로 초대해 보세요.", point: 10 }
        ],
        evening: [
            { icon: "📝", title: "오늘 기분 단어로 쓰기", desc: "'피곤', '그럭저럭' 짧아도 괜찮아요.", point: 5 },
            { icon: "📱", title: "블루라이트 차단 켜기", desc: "눈의 피로를 덜고 잘 준비를 해요.", point: 5 },
            { icon: "🧸", title: "스스로 토닥여주기", desc: "오늘 하루도 버텨낸 나를 칭찬해요.", point: 10 }
        ]
    },
    level2: { 
        msg: "조금씩 에너지가 생기셨군요! 규칙적인 루틴을 만들어봐요.",
        morning: [
            { icon: "🛏️", title: "이불 정리하기", desc: "내가 잔 자리를 정돈하며 마음도 정돈해요.", point: 10 },
            { icon: "🚿", title: "세수하고 거울 보기", desc: "거울 속 내 눈을 바라보며 인사해요.", point: 10 },
            { icon: "👕", title: "잠옷 대신 활동복 입기", desc: "하루를 시작하는 마음가짐이 달라져요.", point: 15 }
        ],
        evening: [
            { icon: "📖", title: "책 2페이지 읽기", desc: "스마트폰 대신 종이의 질감을 느껴봐요.", point: 15 },
            { icon: "🧘", title: "5분 스트레칭", desc: "하루 동안 굳은 몸을 부드럽게 풀어요.", point: 15 },
            { icon: "✨", title: "내일 할 일 1개 적기", desc: "거창하지 않아도 돼요. 딱 하나만.", point: 10 }
        ]
    },
    level3: { 
        msg: "이제 세상 밖으로 나갈 준비가 되셨네요! 멋져요.",
        morning: [
            { icon: "🚶", title: "집 앞 10분 산책", desc: "아침 햇살을 직접 몸으로 느껴보세요.", point: 20 },
            { icon: "👋", title: "가족에게 인사하기", desc: "작은 목소리라도 괜찮아요. '안녕?'", point: 20 },
            { icon: "🗑️", title: "분리수거 하고 오기", desc: "방 밖으로 나가는 구실을 만들어봐요.", point: 15 }
        ],
        evening: [
            { icon: "👟", title: "가벼운 조깅 하기", desc: "심장이 뛰는 느낌을 즐겨보세요.", point: 25 },
            { icon: "📔", title: "감사 일기 쓰기", desc: "오늘 있었던 긍정적인 일 하나를 찾아요.", point: 20 },
            { icon: "📅", title: "주말 계획 세워보기", desc: "가보고 싶었던 곳을 찾아보세요.", point: 20 }
        ]
    }
};

/* =========================================
   [2] 기능: 미션 카드 그리기 & 클릭 이벤트 연결
   ========================================= */
function renderMissions(levelKey) {
    const data = missionDatabase[levelKey];
    
    const morningContainer = document.getElementById('morning-list');
    const eveningContainer = document.getElementById('evening-list');
    const statusMsg = document.getElementById('user-status-msg');
    
    if (!morningContainer || !eveningContainer) return;

    morningContainer.innerHTML = '';
    eveningContainer.innerHTML = '';
    
    if(statusMsg) statusMsg.innerText = `"${data.msg}"`;

    // 카드 HTML 생성 헬퍼 함수
    const createCardHTML = (item) => `
        <div class="action-card"> <div class="card-icon">${item.icon}</div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
            <span class="card-points">+${item.point} P</span>
        </div>
    `;

    // 1. HTML 주입
    data.morning.forEach(item => {
        morningContainer.innerHTML += createCardHTML(item);
    });
    data.evening.forEach(item => {
        eveningContainer.innerHTML += createCardHTML(item);
    });

    // 2. [추가됨] 카드에 클릭 이벤트 리스너 부착
    attachClickEvents();
    
    // 3. 진행도 초기화
    updateProgressBar();
}

// 모든 미션 카드에 '클릭 시 완료' 기능 부여
function attachClickEvents() {
    const cards = document.querySelectorAll('.action-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // 'completed' 클래스 토글 (스타일 변경)
            card.classList.toggle('completed');
            // 진행도 재계산
            updateProgressBar();
        });
    });
}

// [추가됨] 진행도 바 업데이트 계산 함수
function updateProgressBar() {
    // 현재 화면에 보이는(display block) 미션 영역이 아침인지 저녁인지 확인
    const isMorningVisible = document.getElementById('tab-morning').style.display !== 'none';
    const isEveningVisible = document.getElementById('tab-evening').style.display !== 'none';
    
    let targetContainer = null;

    if (isMorningVisible) {
        targetContainer = document.getElementById('morning-list');
    } else if (isEveningVisible) {
        targetContainer = document.getElementById('evening-list');
    }

    // 화면에 미션이 하나도 없으면 0% 처리
    if (!targetContainer) {
        setBar(0);
        return;
    }

    const cards = targetContainer.querySelectorAll('.action-card');
    const total = cards.length;
    if (total === 0) {
        setBar(0);
        return;
    }

    // 완료된(.completed) 카드 개수 세기
    const completed = targetContainer.querySelectorAll('.action-card.completed').length;
    const percent = Math.round((completed / total) * 100);

    setBar(percent);
}

// 화면 그리기 헬퍼
function setBar(percent) {
    const fill = document.getElementById('progress-bar-fill');
    const text = document.getElementById('progress-text');
    
    if(fill && text) {
        fill.style.width = percent + '%';
        text.innerText = percent + '%';
    }
}

function setDifficulty(score) {
    let level = 'level2'; 
    if (score >= 60) level = 'level1';
    else if (score >= 30) level = 'level2';
    else level = 'level3';

    renderMissions(level);
    console.log(`난이도 설정 완료: ${score}점 -> ${level}`);
}

/* =========================================
   [3] 랭킹 페이지 탭 전환
   ========================================= */
function switchTab(tabName) {
    const tabTotal = document.getElementById('tab-total');
    const tabHistory = document.getElementById('tab-history');
    
    if (tabTotal) tabTotal.style.display = 'none';
    if (tabHistory) tabHistory.style.display = 'none';
    
    const buttons = document.querySelectorAll('.ranking-tab-menu .tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const targetTab = document.getElementById('tab-' + tabName);
    if (targetTab) targetTab.style.display = 'block';

    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

/* =========================================
   [4] 랭킹 필터링 & 검색
   ========================================= */
function filterRanking() {
    const tierFilter = document.getElementById('tier-filter');
    const searchBar = document.querySelector('.search-bar');
    const tbody = document.getElementById('ranking-tbody');
    
    if (!tierFilter || !tbody) return;

    const tierValue = tierFilter.value;
    const searchValue = searchBar ? searchBar.value.toLowerCase() : '';
    const rows = tbody.querySelectorAll('tr');

    rows.forEach(row => {
        const tier = row.getAttribute('data-tier');
        const nameEl = row.querySelector('.rank-list-name');
        const name = nameEl ? nameEl.innerText.toLowerCase() : '';
        
        let showTier = (tierValue === 'all' || tier === tierValue);
        let showSearch = (name.includes(searchValue));

        if (showTier && showSearch) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

/* =========================================
   [5] 초기 실행 및 이벤트 리스너 통합
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- A. 실천 페이지 시간 감지 로직 ---
    const missionArea = document.getElementById('mission-content-area');
    const sleepMessage = document.getElementById('sleep-mode-message');
    const breakMessage = document.getElementById('break-mode-message');
    const tabMorning = document.getElementById('tab-morning');
    const tabEvening = document.getElementById('tab-evening');

    if(missionArea && sleepMessage && breakMessage) {
        const currentHour = new Date().getHours();
        //const currentHour = 16; // 테스트용: 아침
        // const currentHour = 20; // 테스트용: 저녁

        console.log(`현재 감지된 시간: ${currentHour}시`);

        // 초기화
        missionArea.style.display = 'none';
        sleepMessage.style.display = 'none';
        breakMessage.style.display = 'none';
        if(tabMorning) tabMorning.style.display = 'none';
        if(tabEvening) tabEvening.style.display = 'none';

        // 1. 수면 시간 (23시 ~ 07시 59분)
        if (currentHour >= 23 || currentHour < 8) {
            sleepMessage.style.display = 'block';
        } 
        // 2. 휴식 시간 (15시 ~ 17시 59분)
        else if (currentHour >= 15 && currentHour < 18) {
            breakMessage.style.display = 'block';
        }
        // 3. 활동 시간
        else {
            missionArea.style.display = 'block';
            setDifficulty(50); // 미션 로드 (렌더링)

            // 렌더링 후 시간대에 맞는 탭 표시
            if (currentHour >= 8 && currentHour < 15) {
                if(tabMorning) tabMorning.style.display = 'block';
            } else {
                if(tabEvening) tabEvening.style.display = 'block';
            }
            
            // [중요] 탭이 보이고 난 뒤 진행도 바를 0%로 초기화
            updateProgressBar();
        }
    }

    // --- B. 랭킹 페이지 필터링 이벤트 ---
    const tierFilter = document.getElementById('tier-filter');
    const searchBar = document.querySelector('.search-bar');
    
    if (tierFilter) tierFilter.addEventListener('change', filterRanking);
    if (searchBar) searchBar.addEventListener('keyup', filterRanking);
});

/* =========================================
   [6] AI 채팅 기능 (복구)
   ========================================= */
function toggleChat() {
    const chatWindow = document.getElementById('ai-chat-window');
    if (chatWindow) {
        if (chatWindow.style.display === 'none' || chatWindow.style.display === '') {
            chatWindow.style.display = 'flex';
            setTimeout(() => document.getElementById('chat-input').focus(), 100);
        } else {
            chatWindow.style.display = 'none';
        }
    }
}

function sendMessage() {
    const inputField = document.getElementById('chat-input');
    const message = inputField.value.trim();
    const chatBody = document.getElementById('chat-body');

    if (message === "") return;

    // 사용자 메시지
    const userBubble = document.createElement('div');
    userBubble.classList.add('chat-message', 'user');
    userBubble.innerText = message;
    chatBody.appendChild(userBubble);

    inputField.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    // 봇 응답 (1초 딜레이)
    setTimeout(() => {
        const botBubble = document.createElement('div');
        botBubble.classList.add('chat-message', 'bot');
        const replies = [
            "그렇군요. 이야기해 주셔서 감사해요.",
            "많이 힘드셨겠어요. 제가 들어드릴게요.",
            "오늘 하루도 정말 고생 많으셨어요.",
            "조금씩 나아질 거예요. 외뚜기가 응원합니다!",
            "저런, 따뜻한 차 한 잔 마시며 쉬어보는 건 어때요?"
        ];
        botBubble.innerText = replies[Math.floor(Math.random() * replies.length)];
        chatBody.appendChild(botBubble);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
}

function handleEnter(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}