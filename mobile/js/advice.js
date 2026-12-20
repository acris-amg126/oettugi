/* advice.js */

document.addEventListener("DOMContentLoaded", function() {
    // 감시할 요소들 선택 (.scroll-reveal 클래스를 가진 모든 요소)
    const revealElements = document.querySelectorAll(".scroll-reveal");

    // Intersection Observer (화면 등장 감지기) 설정
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // 요소가 화면에 10% 이상 보이면
            if (entry.isIntersecting) {
                // active 클래스 추가 -> CSS에서 애니메이션 실행됨
                entry.target.classList.add("active");
                
                // 한 번 나타난 후에는 감시 중단 (깜빡임 방지)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // 10% 정도 보일 때 트리거
    });

    // 각 요소에 대해 감시 시작
    revealElements.forEach((el) => {
        observer.observe(el);
    });
});
