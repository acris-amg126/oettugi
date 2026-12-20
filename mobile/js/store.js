document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Scroll Animation Logic (Intersection Observer)
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 요소가 10% 보일 때 트리거
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 화면에 들어오면 visible 클래스 추가
                entry.target.classList.add('visible');
                // 한 번 애니메이션 후 관찰 중지
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 애니메이션 대상 요소들 선택
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(el => observer.observe(el));


    // 2. Category Filter Logic (작동 기능 추가됨)
    const catBtns = document.querySelectorAll('.cat-btn');
    const products = document.querySelectorAll('.product-card');

    catBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // (1) 버튼 활성화 스타일 처리
            // 모든 버튼에서 active 제거
            catBtns.forEach(b => b.classList.remove('active'));
            // 클릭한 버튼에 active 추가
            this.classList.add('active');

            // (2) 필터링 값 가져오기 (html의 data-filter 값)
            const filterValue = this.getAttribute('data-filter');

            // (3) 상품 보여주기/숨기기 처리
            products.forEach(card => {
                // 상품의 카테고리 값 가져오기
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all') {
                    // '전체'면 무조건 보여줌
                    card.style.display = 'block';
                } else {
                    if (filterValue === cardCategory) {
                        // 카테고리가 일치하면 보여줌
                        card.style.display = 'block';
                    } else {
                        // 일치하지 않으면 숨김
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
});
