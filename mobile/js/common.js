// 메뉴 토글 함수 
function toggle_menu() {
    const sidebar = document.querySelector('.sidebar');
    
    // active on/off
    sidebar.classList.toggle('active');
    
    // 아이콘 변경
    const btn = document.querySelector('.menu_hbg');
    if (sidebar.classList.contains('active')) {
        btn.innerText = '✕';
    } else {
        btn.innerText = '☰';
    }
}

/**
 * 하위 메뉴 토글
 * @param {string} submenuId - 열고 닫을 하위 메뉴의 ID
 * @param {HTMLElement} btn - 클릭한 버튼 요소
 */

/* 하위 메뉴 토글 함수 */
function toggle_submenu(submenuId, btn) {
    const submenu = document.getElementById(submenuId);
    
    submenu.classList.toggle('active');
    
    btn.classList.toggle('open');
}

// 사이드바가 열려있을 때 메인 화면을 터치하면 메뉴 닫기
document.addEventListener('click', function(event) {
    const sidebar = document.querySelector('.sidebar');
    const menuBtn = document.querySelector('.menu_hbg');
    
    if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
        if (sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            menuBtn.innerText = '☰';
        }
    }
});
