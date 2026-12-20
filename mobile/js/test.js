document.addEventListener("DOMContentLoaded", function() {
    initScrollAnimation();
});

// 스크롤 시 요소가 부드럽게 떠오르는 애니메이션
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 한 번 나타나면 관찰 중지 (선택 사항, 계속 효과 주려면 삭제)
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.15, // 요소가 15% 보일 때 작동
        rootMargin: "0px 0px -50px 0px" // 뷰포트 하단보다 조금 위에서 작동 시작
    });

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => observer.observe(el));
}

// 점수 계산 함수
function calculateScore() {
    const totalQuestions = 13;
    let totalScore = 0;
    let allAnswered = true;

    for (let i = 1; i <= totalQuestions; i++) {
        const radios = document.getElementsByName('q' + i);
        let checked = false;
        
        for (const radio of radios) {
            if (radio.checked) {
                totalScore += parseInt(radio.value);
                checked = true;
                break;
            }
        }

        // 선택 안 한 문제가 있을 때
        if (!checked) {
            allAnswered = false;
            // 알림 대신 해당 위치로 스크롤만 부드럽게 이동해도 사용자 경험에 좋음
            alert("모든 질문에 답변해주세요. (" + i + "번 문항)");
            
            const targetCard = radios[0].closest('.q-card');
            // 헤더 높이 등을 고려해 중앙으로 이동
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
    }

    totalScore = parseInt((totalScore / 65) * 100)

    if (allAnswered) {
        showResult(totalScore);
    }
}

// 결과 모달 표시
function showResult(score) {
    const modal = document.getElementById('resultModal');
    const scoreSpan = document.getElementById('totalScore');
    const title = document.getElementById('resultTitle');
    const desc = document.getElementById('resultDesc');

    // 카운트 업 애니메이션 효과 (숫자가 호로록 올라가는 효과)
    animateValue(scoreSpan, 0, score, 1000);

    // 점수 구간별 멘트 (총점: 13 ~ 65)
    // 13~26: 건강 / 27~45: 주의 / 46~65: 위험
    if (score <= 33) {
        title.innerText = "안정적인 마음 날씨 ☀️";
        desc.innerText = "현재 고립감이 거의 느껴지지 않는 건강한 상태입니다. 지금처럼 주변과 소통하며 즐거운 일상을 유지해보세요!";
    } else if (score <= 66) {
        title.innerText = "약간의 먹구름 ☁️";
        desc.innerText = "가끔 고립감이나 외로움을 느끼고 계시네요. 혼자 삭히기보다 외뚜기 쉼터에서 가벼운 수다로 털어보는 건 어떨까요?";
    } else {
        title.innerText = "도움이 필요한 비 ☔️";
        desc.innerText = "현재 마음의 돌봄이 많이 필요한 상태입니다. 혼자 해결하려 하지 마세요. 저희가 당신의 작은 우산이 되어 드릴게요.";
    }

    modal.classList.remove('hidden');
}

// 숫자 카운트 업 애니메이션 함수
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// 모달 닫기
function closeModal() {
    document.getElementById('resultModal').classList.add('hidden');
}
