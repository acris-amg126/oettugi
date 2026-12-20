/* community_talk.js */

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. 스크롤 애니메이션 관찰자(Observer) 설정
    // 화면의 10% 정도가 보이면 애니메이션 시작 (threshold: 0.1)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 요소가 화면에 들어왔을 때
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 한 번 애니메이션 실행 후에는 관찰 중단 (성능 최적화)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 2. 애니메이션 적용 대상(.scroll-element)들을 찾아서 관찰 시작
    const scrollElements = document.querySelectorAll('.scroll-element');
    scrollElements.forEach((el) => {
        observer.observe(el);
    });

    // 3. 플로팅 버튼(FAB) 스크롤에 따른 반응 (선택 사항: 스크롤 내릴 때 살짝 숨김 등)
    // 현재는 단순 클릭 이벤트만 연결합니다.
    const fabBtn = document.querySelector('.fab-write');
    if(fabBtn) {
        fabBtn.addEventListener('click', function() {
            // 글쓰기 페이지로 이동하거나 모달 띄우기
            alert('글쓰기 기능은 준비 중입니다! 📝');
        });
    }
});
