/* ranking.js */

document.addEventListener("DOMContentLoaded", () => {
    initializeScrollAnimation();
    
    // history 탭이 기본 active 상태라면 그래프 애니메이션 실행
    if(document.getElementById('tab-history').classList.contains('active')){
        setTimeout(animateBars, 300); // 탭 슬라이드 후 실행
    }

    const tierFilter = document.getElementById('tier-filter');
    const searchBar = document.querySelector('.search-bar');
    
    if (tierFilter) tierFilter.addEventListener('change', filterRanking);
    if (searchBar) searchBar.addEventListener('keyup', filterRanking);
});

/* 탭 전환 */
function switchTab(tabName) {
    // 탭 내용 제어
    const contents = document.getElementsByClassName('tab-content');
    for(let content of contents) {
        content.classList.remove('active');
        content.style.display = 'none'; 
    }

    // 버튼 제어
    const buttons = document.querySelectorAll('.ranking-tab-menu .tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // 타겟 활성화
    const targetTab = document.getElementById('tab-' + tabName);
    if (targetTab) {
        targetTab.style.display = 'block';
        // reflow 강제 후 active 클래스 추가 (애니메이션 위함)
        void targetTab.offsetWidth; 
        targetTab.classList.add('active');
        
        if(tabName === 'history') animateBars();
    }

    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

/* 필터링 */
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
            row.classList.remove('hidden');
        } else {
            row.classList.add('hidden');
        }
    });
}

/* 스크롤 등장 효과 */
function initializeScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));
}

/* 그래프 바 애니메이션 */
function animateBars() {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.style.height = '0%'; // 초기화
        setTimeout(() => {
            const targetHeight = bar.getAttribute('data-height');
            if(targetHeight) bar.style.height = targetHeight;
        }, 100);
    });
}
