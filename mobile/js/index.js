/* js/index.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. 애니메이션 줄 요소들 찾기
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // 2. 관찰자(Observer) 설정
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 화면에 보이면 'active' 클래스 추가 -> CSS에서 애니메이션 발동
                entry.target.classList.add('active');
            }
        });
    };

    const revealOptions = {
        threshold: 0.15, // 요소가 15% 정도 보일 때 실행
        rootMargin: "0px 0px -50px 0px" // 바닥에서 조금 떠서 실행되도록 조정
    };

    const observer = new IntersectionObserver(revealCallback, revealOptions);

    // 3. 각 요소 관찰 시작
    revealElements.forEach(el => {
        observer.observe(el);
    });
});
