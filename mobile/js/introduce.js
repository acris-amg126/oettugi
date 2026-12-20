/* introduce.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. 관찰할 대상들 선정 (class="scroll-animate" 인 요소들)
    const targets = document.querySelectorAll('.scroll-animate');

    // 2. 옵저버 옵션 설정
    const options = {
        root: null, // 뷰포트 기준
        threshold: 0.15, // 요소가 화면에 15% 정도 보이면 실행
    };

    // 3. 콜백 함수 (관찰 대상이 화면에 들어왔을 때 실행됨)
    const callback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 화면에 들어오면 'visible' 클래스 추가 -> CSS에서 애니메이션 실행
                entry.target.classList.add('visible');
                
                // 한 번 애니메이션 후에는 관찰 중지 (성능 최적화)
                observer.unobserve(entry.target);
            }
        });
    };

    // 4. 옵저버 생성 및 대상 등록
    const observer = new IntersectionObserver(callback, options);
    
    targets.forEach(target => {
        observer.observe(target);
    });
});
