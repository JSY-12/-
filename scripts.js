document.addEventListener('DOMContentLoaded', () => {
  // 1. 온라인 사용자 목록 데이터
  const onlineUsers = ['호두아빠', '호두엄마', '호두이모', '호두삼촌', '호두고모'];
  const userList = document.getElementById('online-users');
  onlineUsers.forEach(u => {
    const li = document.createElement('li');
    li.style.margin = "10px 0";
    li.innerHTML = `<span style="color:#3fb950">●</span> ${u}`;
    userList.appendChild(li);
  });

  // 2. 사이드바 토글
  const sidebar = document.getElementById('sidebar-container');
  const toggleBtn = document.getElementById('toggle-sidebar');
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });

  // 3. 탭 클릭 시 사진 전환 (수동 방식)
  const tabs = document.querySelectorAll('.tab');
  const images = document.querySelectorAll('.image-viewport img');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // 모든 활성 상태 초기화
      tabs.forEach(t => t.classList.remove('active'));
      images.forEach(img => img.classList.remove('active'));

      // 선택한 탭 및 이미지 활성화
      tab.classList.add('active');
      const idx = tab.getAttribute('data-index');
      images[idx].classList.add('active');
    });
  });

  // 4. 배경 코드 텍스트
  const bg = document.getElementById('bg-code');
  bg.textContent = `const VALORANT = () => {\n  init();\n  play();\n}`.repeat(50);

  // 5. 게시글 추가
  const submitBtn = document.getElementById('submit-btn');
  submitBtn.addEventListener('click', () => {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    if (!title || !content) return;

    const post = document.createElement('div');
    post.className = 'post';
    post.style.padding = "15px";
    post.style.borderBottom = "1px solid #30363d";
    post.innerHTML = `<h3 style="color:#58a6ff">> ${title}</h3><p>${content}</p>`;
    
    document.getElementById('post-container').prepend(post);
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
  });
});

function showAlert(m) {
  alert(`[CMD]: ${m} 실행됨`);
}