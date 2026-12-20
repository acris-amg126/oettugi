/* practice.js */

document.addEventListener("DOMContentLoaded", function() {
    // [기존] 스크롤 애니메이션 관찰자
    const revealElements = document.querySelectorAll(".scroll-reveal");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});

/**
 * 탭 전환 함수
 * @param {string} type - 'morning' 또는 'evening'
 */
function switchTab(type) {
    // 1. 모든 탭 버튼 비활성화 스타일 적용
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // 2. 클릭된 버튼만 활성화 (이벤트가 발생한 버튼 찾기)
    // 인자로 넘어온 type을 이용해 조건부로 스타일링하거나, 
    // 여기서는 간단히 event.target을 쓸 수 없으니 querySelector로 찾아서 처리
    if (type === 'morning') {
        buttons[0].classList.add('active');
        document.getElementById('morning-list').classList.add('active');
        document.getElementById('evening-list').classList.remove('active');
    } else {
        buttons[1].classList.add('active');
        document.getElementById('morning-list').classList.remove('active');
        document.getElementById('evening-list').classList.add('active');
    }
}
