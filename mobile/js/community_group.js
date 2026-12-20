// community_group.js

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Intersection Observer 설정 (스크롤 애니메이션)
    const observerOptions = {
        root: null, // 뷰포트 기준
        rootMargin: '0px',
        threshold: 0.1 // 요소가 10% 정도 보이면 애니메이션 실행
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 요소가 화면에 들어오면
            if (entry.isIntersecting) {
                // active 클래스를 추가하여 CSS 애니메이션 발동
                entry.target.classList.add('active');
                
                // 한 번 애니메이션 되면 관찰 중지 (성능 최적화)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 2. 애니메이션 대상 요소들 선택 (.scroll-animate 클래스를 가진 모든 요소)
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    // 3. 각 요소 관찰 시작
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // 4. (선택사항) 카드 클릭 시 이벤트 처리
    const cards = document.querySelectorAll('.group-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // 상세 페이지로 이동하는 로직을 나중에 여기에 추가
            // location.href = 'detail.html';
            console.log("카드 클릭됨");
        });
    });

    // 5. 글쓰기 버튼 이벤트
    const writeBtn = document.querySelector('.write-btn');
    if(writeBtn) {
        writeBtn.addEventListener('click', function() {
            alert("로그인 후 모임을 개설할 수 있습니다."); // 임시 알림
        });
    }
});
