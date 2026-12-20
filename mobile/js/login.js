/* login.js */

document.addEventListener("DOMContentLoaded", function() {
    // 1. 애니메이션 대상 요소 선택
    const animatedElements = document.querySelectorAll('.scroll-animate');

    // 2. Intersection Observer 설정
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    // 3. 관찰자 콜백
    const observerCallback = (entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // 약간의 시차를 두고 등장 (0.15초 간격)
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150); 

                observer.unobserve(entry.target);
            }
        });
    };

    // 4. 실행
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
