/* signup.js */

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. 스크롤 애니메이션 구현 (IntersectionObserver 사용)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // 요소가 10% 보일 때 트리거
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // 한 번 보이면 감시 중단
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(el => observer.observe(el));


    // 2. 인증 관련 UI 인터랙션 (시뮬레이션)
    const btnRequest = document.querySelector('.form-group .btn-outline'); // 첫 번째 버튼 (인증요청)
    const authInput = document.getElementById('auth-code');
    const authBtn = authInput.nextElementSibling; // 확인 버튼
    const phoneInput = document.getElementById('phone');

    // 인증 요청 버튼 클릭 시
    if(btnRequest) {
        btnRequest.addEventListener('click', function() {
            if(phoneInput.value.length < 10) {
                alert("올바른 휴대전화 번호를 입력해주세요.");
                return;
            }
            alert("인증번호가 발송되었습니다. (테스트: 123456)");
            authInput.disabled = false;
            authBtn.disabled = false;
            authInput.focus();
        });
    }

    // 인증 번호 확인 버튼 클릭 시
    if(authBtn) {
        authBtn.addEventListener('click', function() {
            if(authInput.value === "123456") { // 테스트용 하드코딩
                alert("인증이 완료되었습니다.");
                authInput.disabled = true;
                authBtn.disabled = true;
                authBtn.innerText = "완료";
            } else {
                alert("인증번호가 일치하지 않습니다.");
            }
        });
    }

    // 3. 비밀번호 확인 실시간 체크
    const pwInput = document.getElementById('userpw');
    const pwConfirmInput = document.getElementById('userpw-confirm');
    const pwErrorMsg = document.getElementById('pw-error-msg');

    function checkPasswordMatch() {
        if(pwConfirmInput.value === "") {
            pwErrorMsg.style.display = 'none';
            return;
        }

        if(pwInput.value !== pwConfirmInput.value) {
            pwErrorMsg.innerText = "비밀번호가 일치하지 않습니다.";
            pwErrorMsg.style.display = 'block';
        } else {
            pwErrorMsg.style.display = 'none';
        }
    }

    pwInput.addEventListener('input', checkPasswordMatch);
    pwConfirmInput.addEventListener('input', checkPasswordMatch);

    // 4. 폼 제출 시 유효성 검사
    const form = document.querySelector('.signup-form');
    form.addEventListener('submit', function(e) {
        // 실제로는 여기서 서버로 데이터를 보냅니다.
        // 현재는 preventDefault 없이 action으로 이동하게 두거나, 
        // 간단한 확인만 합니다.
        
        if(pwInput.value !== pwConfirmInput.value) {
            e.preventDefault(); // 이동 막기
            alert("비밀번호가 일치하지 않습니다. 다시 확인해주세요.");
            pwConfirmInput.focus();
        }
    });
});
