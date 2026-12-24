/* ══════════ 레이아웃 ══════════
   모든 페이지가 함께 쓰는 껍데기다. 상단바, 점프바, 알림창, 바닥글, 시트.
   한 곳에서만 고치면 모든 페이지가 같이 바뀐다.
   Next.js 로 옮기면 이 파일이 app/layout.tsx 자리다. */
(function(){
  const TOP = `<!-- commel 워드마크. 한 번만 심어 두고 <use> 로 꺼내 쓴다.
     path 가 fill:currentColor 라 꺼낸 자리의 글자색을 그대로 따라간다 —
     위 네비가 사진 위에서 흰색으로 뒤집히면 로고도 같이 뒤집힌다. -->
<svg width="0" height="0" aria-hidden="true" style="position:absolute"><symbol id="logo-commel" viewBox="0 0 573.51 125.93"><path fill="currentColor" fill-rule="evenodd" d="M572.23 124.65L563.23 124.77L561.85 123.42L561.89 2.42L562.23 0.99L563.23 0.00L572.23 0.14L573.30 1.42L573.51 123.42L572.23 124.65ZM49.23 125.54L42.23 125.60L33.23 124.04L29.23 122.93L22.23 119.69L17.27 116.42L13.55 113.42L10.62 110.42L6.16 104.42L1.97 95.42L0.44 88.42L0.00 83.42L0.10 79.42L1.75 70.42L4.75 63.42L7.77 58.42L11.92 53.42L15.02 50.42L21.23 45.87L27.23 42.77L36.23 39.90L44.23 39.08L48.23 39.15L56.23 39.96L61.23 41.50L65.23 42.87L71.23 45.98L78.23 51.26L82.13 55.42L81.23 56.89L78.23 58.90L73.23 61.96L72.23 61.97L67.16 57.42L60.23 53.25L54.05 51.42L48.85 50.42L42.23 50.42L39.23 50.96L31.55 53.42L26.23 56.37L22.45 59.42L19.54 62.42L15.23 68.80L13.23 74.13L12.20 79.42L12.13 84.42L13.23 90.82L15.23 96.07L17.97 100.42L22.23 105.18L27.37 109.42L33.38 112.42L38.23 113.69L47.23 114.38L53.23 113.68L57.23 112.60L61.23 110.78L67.86 106.42L72.23 102.21L73.23 102.14L77.23 104.10L82.12 107.42L81.23 109.25L76.95 113.42L68.23 119.85L62.23 122.62L58.23 123.85L49.23 125.54ZM139.23 125.43L133.23 125.60L123.23 123.85L120.23 122.86L114.23 119.90L109.23 116.75L103.23 111.13L100.10 107.42L96.67 101.42L94.04 94.42L92.80 87.42L92.67 79.42L93.90 71.42L96.90 63.42L99.82 58.42L106.23 51.11L112.23 46.12L118.23 42.94L129.23 39.83L136.23 39.43L144.23 40.13L153.23 43.07L158.23 45.74L163.23 49.05L170.38 56.42L173.82 61.42L176.56 67.42L177.99 72.42L178.95 78.42L178.85 86.42L177.90 92.42L176.57 97.42L173.74 103.42L168.65 110.42L165.89 113.42L162.23 116.52L155.23 120.95L151.23 122.87L148.23 123.82L139.23 125.43ZM451.23 124.61L442.23 124.47L441.23 124.14L440.71 123.42L440.63 77.42L440.23 73.03L438.42 66.42L435.23 60.57L431.23 56.25L427.04 53.42L423.23 51.78L420.23 50.99L417.23 50.43L414.12 50.42L409.23 51.37L404.23 53.24L399.51 56.42L397.23 58.63L394.23 62.42L392.73 65.42L391.13 69.42L389.93 76.42L389.90 123.42L389.23 124.35L388.23 124.60L380.23 124.59L379.23 124.37L378.12 123.42L378.26 77.42L377.56 71.42L376.23 66.70L373.23 60.98L370.23 57.50L364.88 53.42L360.18 51.42L355.23 50.54L351.23 50.64L347.23 51.40L342.23 53.29L336.21 57.42L333.23 60.78L330.23 65.64L328.89 69.42L327.43 77.42L327.36 123.42L326.23 124.69L316.23 124.51L315.49 123.42L315.47 77.42L314.45 71.42L312.23 64.76L308.81 59.42L306.09 56.42L304.23 55.03L301.78 53.42L298.23 51.86L292.23 50.49L290.23 50.42L284.23 51.28L281.23 52.19L278.23 53.38L273.75 56.42L270.83 59.42L268.01 63.42L266.16 67.42L264.96 71.42L264.21 77.42L264.17 123.42L263.23 124.34L262.23 124.62L254.23 124.59L253.23 124.29L252.61 123.42L252.46 75.42L251.23 68.91L248.37 62.42L245.23 58.21L243.23 56.25L239.23 53.42L233.23 51.25L227.23 50.63L222.23 51.16L216.23 53.29L211.69 56.42L208.23 60.12L205.23 64.57L202.85 70.42L201.85 76.42L201.80 123.42L201.23 124.22L200.23 124.56L191.23 124.68L190.15 123.42L190.13 77.42L190.73 70.42L192.10 65.42L195.14 58.42L198.23 53.95L201.23 50.54L206.23 46.30L212.23 42.88L221.23 39.85L228.23 39.52L235.23 39.95L244.23 43.07L249.23 46.18L252.23 48.84L255.43 52.42L259.23 58.56L260.23 58.09L262.23 54.87L266.66 49.42L270.23 46.23L275.23 42.89L279.23 41.20L284.23 39.83L291.23 39.50L298.23 40.06L306.23 42.84L313.23 47.27L316.55 50.42L319.59 54.42L322.23 59.32L323.23 60.08L324.23 59.15L326.09 55.42L329.12 51.42L334.23 46.16L339.23 42.87L347.23 39.97L354.23 39.54L361.23 39.91L370.23 42.87L375.23 46.05L377.23 47.77L380.58 51.42L383.44 55.42L384.23 57.35L385.23 58.14L386.23 58.35L387.00 56.42L389.73 52.42L393.23 48.58L396.23 45.87L401.23 42.93L410.23 39.87L417.23 39.54L423.23 39.90L432.23 42.89L437.23 45.88L441.23 49.18L444.68 53.42L447.24 57.42L450.46 64.42L451.73 69.42L452.34 76.42L452.38 123.42L451.23 124.61ZM514.23 125.58L505.23 125.93L500.23 125.62L496.23 124.79L489.23 122.69L481.23 118.07L476.23 113.83L473.23 110.66L468.74 104.42L465.91 98.42L463.93 90.42L463.28 83.42L463.85 76.42L464.77 71.42L465.88 67.42L468.69 61.42L471.82 56.42L477.52 50.42L483.23 46.13L489.23 42.95L499.23 39.95L507.23 39.50L516.23 40.04L525.23 42.95L533.23 47.46L539.88 53.42L542.42 56.42L545.52 61.42L548.63 69.42L549.87 75.42L550.24 84.42L549.98 85.42L549.23 85.97L477.23 86.04L476.01 86.42L475.66 88.42L476.13 92.42L479.15 99.42L482.23 103.76L488.23 109.52L493.49 112.42L497.23 113.83L503.23 115.14L507.23 115.46L511.23 115.09L517.23 113.84L521.23 112.57L525.23 110.55L530.87 106.42L533.23 103.72L535.23 102.95L542.23 107.12L543.46 108.42L543.41 109.42L542.82 110.42L539.23 114.05L536.23 116.56L531.23 119.88L525.23 122.79L521.23 124.10L514.23 125.58ZM536.61 76.42L537.88 75.42L538.08 74.42L536.59 69.42L535.34 66.42L533.42 63.42L530.15 59.42L526.74 56.42L522.12 53.42L516.66 51.42L509.23 50.17L504.23 50.32L497.23 51.86L492.86 53.42L487.75 56.42L482.23 61.44L479.20 65.42L476.19 72.42L475.84 74.42L476.23 75.94L477.23 76.42L536.61 76.42ZM138.23 114.42L143.23 113.63L147.19 112.42L150.23 110.94L154.23 108.40L160.23 102.68L163.26 98.42L166.23 91.13L167.24 81.42L166.39 74.42L164.92 70.42L162.23 65.42L160.23 62.54L157.23 59.28L153.65 56.42L148.23 53.23L142.89 51.42L136.23 50.42L128.84 51.42L123.23 53.19L117.47 56.42L113.23 60.11L110.23 63.73L107.23 68.59L105.80 72.42L104.57 77.42L104.00 83.42L104.88 89.42L107.21 96.42L110.21 101.42L114.55 106.42L118.25 109.42L124.23 112.54L131.23 114.20L138.23 114.42Z"/></symbol><symbol id="spark" viewBox="0 0 100 100"><path fill="currentColor" d="M57.0 3.0C57.0 31.0,69.0 43.0,97.0 43.0C69.0 43.0,57.0 55.0,57.0 83.0C57.0 55.0,45.0 43.0,17.0 43.0C45.0 43.0,57.0 31.0,57.0 3.0Z"/><path fill="#C7D600" d="M23.0 53.0C23.0 65.9,29.1 72.0,42.0 72.0C29.1 72.0,23.0 78.1,23.0 91.0C23.0 78.1,16.9 72.0,4.0 72.0C16.9 72.0,23.0 65.9,23.0 53.0Z"/><path fill="currentColor" opacity="0.6" d="M28.0 9.0C28.0 16.3,31.7 20.0,39.0 20.0C31.7 20.0,28.0 23.7,28.0 31.0C28.0 23.7,24.3 20.0,17.0 20.0C24.3 20.0,28.0 16.3,28.0 9.0Z"/></symbol></svg>


<div class="jumpbar" id="jumpbar">
  <button data-jump="scr-login">로그인</button><button data-jump="scr-agree">약관동의</button><button data-jump="scr-ob1">온보딩</button>
  <button data-jump="scr-home">홈</button>
  <button data-jump="scr-price">멤버십</button>
  <button data-jump="scr-search">검색</button>
  <button data-jump="scr-chat">낙타AI</button><button data-jump="scr-chatstart">AI선택지</button><button data-jump="scr-chatroom">AI대화</button>
  <button data-jump="scr-library">인사이트</button><button data-jump="scr-reader">모아보기리더</button><button data-jump="scr-notekit">코킷별기록</button>
  <button data-jump="scr-viewer">뷰어</button><button data-jump="scr-viewer" data-free="1">뷰어(무료)</button>
  <button data-jump="scr-done">완독직후</button>
  <button data-jump="scr-series" data-owns="1">시리즈(보유)</button><button data-jump="scr-lp-class" data-owns="0">클래스(미보유)</button>
  <button data-jump="scr-my">내 코킷</button><button data-jump="scr-interest">관심사</button><button data-jump="scr-settings">설정</button><button data-jump="scr-orders">이용내역</button><button data-jump="scr-sub">구독관리</button><button data-jump="scr-pay">결제수단</button><button data-jump="scr-unsub">해지</button><button data-jump="scr-read">읽기</button><button data-jump="scr-account">계정</button><button data-jump="scr-notiset">알림설정</button><button data-jump="scr-lang">언어</button><button data-jump="scr-legal">약관</button><button data-jump="scr-doc">약관본문</button><button data-jump="scr-help">문의</button><button data-jump="scr-ask">문의작성</button><button data-jump="scr-ask-done">문의완료</button><button data-jump="scr-leave">탈퇴</button><button data-jump="scr-leave-done">탈퇴완료</button>
  <button data-jump="scr-noti">알림</button>
</div>

<div class="phone">

<!-- ══════════ 상단 네비 (데스크톱) ══════════
     사이트맵은 앱과 똑같다(리건, 2026-08-22). 메뉴는 앱 하단 탭 다섯 개 그대로고,
     설정은 여기 올리지 않는다 — 앱에서 '내 코킷 → 톱니' 로 들어가는 자리를 그대로 지킨다.
     같은 서비스인데 웹에서만 메뉴 구조가 다르면 그건 다른 서비스다. -->
<header class="wnav">
  <div class="wnav-inner">
    <span class="wnav-logo" data-tab="scr-home"><svg class="logo-mark" role="img" aria-label="commel"><use href="#logo-commel"/></svg></span>
    <!-- 한 곳으로 가는 길은 하나만 둔다(리건, 2026-08-22).
         내 코킷은 오른쪽 프로필 버튼으로만, 낙타AI 는 오른쪽 아래 창으로만 간다. -->
    <div class="wnav-right">
      <!-- 메뉴는 알약 통 하나에 담는다. 지금 있는 곳만 검게 채워 표시한다. -->
      <nav class="wnav-pill">
        <!-- 활성 표시는 버튼마다 칠하는 게 아니라 잉크 하나가 옮겨 다닌다 -->
        <span class="pill-ink" id="pill-ink"></span>
        <button data-tab="scr-home">홈</button>
        <button data-tab="scr-price">멤버십</button>
        <button data-tab="scr-search">코킷 찾기</button>
        <button data-tab="scr-chat">낙타AI</button>
        <button data-tab="scr-library">인사이트</button>
        <button data-tab="scr-my">내 코킷</button>
      </nav>
      <button class="wnav-ic" data-go="scr-noti" aria-label="알림"><i data-lucide="bell"></i><span class="wnav-dot"></span></button>
    </div>
  </div>
</header>`;

  const TAIL = `<!-- ══════════ 낙타AI ══════════
     감싸개는 display:contents 라 있으나 마나다 — 안의 화면들이 그대로 한 화면을 차지한다.
     넓은 화면에서는 LLM 앱과 같은 짜임이 된다: 위는 대화, 아래는 붙박이 입력창. -->


<!-- 알림 — 넓은 화면에서는 종 바로 아래 작은 창으로 뜬다.
     알림 하나 보려고 보던 화면을 통째로 갈아치울 이유가 없다.
     좁은 화면에서는 display:contents 라 앱처럼 한 화면을 차지한다. -->
<div class="noti-pop" id="noti-pop">
<!-- ══════════ 알림 센터 ══════════ -->
<section class="screen" id="scr-noti">
  <div class="gnb">
    <i data-lucide="chevron-left" data-back></i>
    <span class="gnb-title">알림</span>
    <span style="font-size:11px;color:var(--text-light)">모두 읽음</span>
  </div>
  <div class="scroll">
    <div class="noti-row" data-go="scr-viewer">
      <div class="noti-ic"><i data-lucide="mail"></i><span class="dot"></span></div>
      <div class="noti-body">
        <div class="noti-title">새 코킷이 도착했어요</div>
        <div class="noti-desc">CO:KIT 89 · 프롬프트 대신, 마케터의 기준을 넣었습니다</div>
        <div class="noti-time">2시간 전</div>
      </div>
    </div>
    <div class="noti-row" data-go="scr-series">
      <div class="noti-ic"><i data-lucide="layers"></i><span class="dot"></span></div>
      <div class="noti-body">
        <div class="noti-title">브랜딩 클래스 4강이 기다리고 있어요</div>
        <div class="noti-desc">3강 완독 후 2주가 지났어요. 이어서 읽어볼까요?</div>
        <div class="noti-time">어제</div>
      </div>
    </div>
    <div class="noti-row read" data-go="scr-library">
      <div class="noti-ic"><i data-lucide="pen-line"></i></div>
      <div class="noti-body">
        <div class="noti-title">지난주 남긴 기록을 다시 볼까요?</div>
        <div class="noti-desc">"내 피드 9칸이 전부 오픈 안내랑 후기다…"</div>
        <div class="noti-time">3일 전</div>
      </div>
    </div>
    <div class="noti-row read">
      <div class="noti-ic"><i data-lucide="megaphone"></i></div>
      <div class="noti-body">
        <div class="noti-title">공지사항</div>
        <div class="noti-desc">서비스 업데이트 안내</div>
        <div class="noti-time">1주 전</div>
      </div>
    </div>
  </div>
</section>
</div>
<div class="noti-bd" id="noti-bd"></div>

<!-- 데스크톱에서 관심사·설정은 화면을 갈아치우지 않고 가운데 창으로 뜬다.
     보던 '내 코킷' 을 뒤에 두고 잠깐 다녀오는 곳이기 때문이다. -->
<div class="modal-bd" id="modal-bd"></div>
<button class="modal-x" id="modal-x" aria-label="닫기"><i data-lucide="x"></i></button>



<!-- ══════════ 푸터 (데스크톱) ══════════
     링크는 앱에 실제로 있는 화면만 가리킨다. 웹에서만 갈 수 있는 곳을 만들지 않는다. -->
<footer class="wfoot">
  <div class="wfoot-inner">
    <div class="wfoot-grid">
      <div>
        <p class="wfoot-name"><svg class="logo-mark" role="img" aria-label="commel"><use href="#logo-commel"/></svg></p>
        <p class="wfoot-desc">사업의 본질을 읽는 시간</p>
      </div>
      <div class="wfoot-col">
        <p class="wfoot-col-title">서비스</p>
        <button data-tab="scr-home">홈</button>
        <button data-tab="scr-price">멤버십</button>
        <button data-tab="scr-search">코킷 찾기</button>
        <button data-tab="scr-chat">낙타AI</button>
        <button data-tab="scr-library">인사이트</button>
        <button data-tab="scr-my">내 코킷</button>
      </div>
      <div class="wfoot-col">
        <p class="wfoot-col-title">고객 지원</p>
        <button data-go="scr-help">문의하기</button>
        <button data-go="scr-legal">약관 및 정책</button>
      </div>
      <div class="wfoot-col">
        <p class="wfoot-col-title">문의</p>
        <span>help@refeeel.co</span>
      </div>
    </div>
    <div class="wfoot-bottom">
      <span>© 2026 COMMEL. All rights reserved.</span>
      <span><button data-go="scr-doc">이용약관</button> | <button data-go="scr-doc">개인정보처리방침</button></span>
    </div>
  </div>
</footer>

<!-- 시트·토스트·조각은 무대 밖에 둔다. 화면 전체를 덮어야 하는 것들이다 -->
<!-- 로그아웃 — 되돌릴 수 있는 일이라 짧게 묻고 끝낸다 -->
<div class="sheet-wrap" id="sheet-logout">
  <div class="sheet-bd" data-closesheet></div>
  <div class="sheet">
    <div class="sheet-grip"></div>
    <div class="sheet-msg">
      <h4>로그아웃할까요?</h4>
      <p>다시 로그인하시면 밑줄과 메모는 그대로 있어요.</p>
    </div>
    <div class="sheet-act">
      <button class="btn btn-primary" data-jump="scr-login">로그아웃</button>
      <button class="btn btn-ghost" data-closesheet>취소</button>
    </div>
  </div>
</div>

<!-- 탈퇴 — 사라지는 숫자와 되살릴 수 있는 기한을 한 번 더 말한다 -->
<div class="sheet-wrap" id="sheet-leave">
  <div class="sheet-bd" data-closesheet></div>
  <div class="sheet">
    <div class="sheet-grip"></div>
    <div class="sheet-msg">
      <h4>정말 탈퇴하시겠어요?</h4>
      <p>남기신 밑줄 10개와 메모 6개를 30일 동안 보관해요. 그 안에 다시 로그인하시면 그대로 돌아오고, 지나면 지워져요.</p>
    </div>
    <div class="sheet-act">
      <button class="btn btn-danger" data-go="scr-leave-done">탈퇴하기</button>
      <button class="btn btn-ghost" data-closesheet>취소</button>
    </div>
  </div>
</div>

<!-- 구독 해지 — 되돌릴 수 있는 일이라 짧게 묻는다. 탈퇴 시트와 무게가 다르다 -->
<div class="sheet-wrap" id="sheet-unsub">
  <div class="sheet-bd" data-closesheet></div>
  <div class="sheet">
    <div class="sheet-grip"></div>
    <div class="sheet-msg">
      <h4>구독을 멈출까요?</h4>
      <p>9월 7일까지는 그대로 읽으실 수 있고, 남기신 기록도 그대로 있어요.</p>
    </div>
    <div class="sheet-act">
      <button class="btn btn-danger" data-go="scr-unsub-done">구독 해지하기</button>
      <button class="btn btn-ghost" data-closesheet>계속 구독하기</button>
    </div>
  </div>
</div>

<!-- 메모 — 밑줄과 달리 품이 드는 일이라 시트를 띄워 쓰게 한다.
     원문을 위에 붙여 두는 이유: 뭘 보고 쓴 메모인지 나중에 나도 모른다. -->
<div class="sheet-wrap" id="sheet-memo">
  <div class="sheet-bd" data-closesheet></div>
  <div class="sheet">
    <div class="sheet-grip"></div>
    <div class="sheet-msg"><p id="memo-src" style="margin-top:0;padding-left:11px;border-left:2px solid var(--border-default)"></p></div>
    <div style="padding:14px 20px 0">
      <div class="ta-wrap">
        <textarea class="ta" id="memo-ta" style="min-height:118px" placeholder="이 문장을 보고 든 생각을 적어보세요. 말로 남기셔도 돼요."></textarea>
        <button class="mic" id="memo-mic" aria-label="음성으로 메모"><i data-lucide="mic"></i></button>
      </div>
      <div class="mic-hint" id="mic-hint">
        <span class="mic-wave"><i></i><i></i><i></i><i></i></span>듣고 있어요 · 다시 누르면 멈춰요
      </div>
    </div>
    <div class="sheet-act">
      <button class="btn btn-primary" id="memo-save">저장</button>
      <button class="btn btn-ghost" data-closesheet>취소</button>
    </div>
  </div>
</div>

<div id="confetti"></div>
<div id="toast"></div>

<div class="sheet-wrap" id="sortsheet">
  <div class="sheet-bd" data-sheet="close"></div>
  <div class="sheet">
    <div class="sheet-grip"></div>
    <div class="sheet-title">정렬</div>
    <div id="sheet-rows"></div>
  </div>
</div>

</div><!-- /.phone -->`;

  /* 점프바와 로고 기호는 body 맨 앞, 상단바는 .phone 맨 앞, 나머지는 .phone 맨 뒤 */
  const phone = document.querySelector('.phone');
  const cut = TOP.indexOf('<div class="phone">');
  document.body.insertAdjacentHTML('afterbegin', TOP.slice(0, cut));
  phone.insertAdjacentHTML('afterbegin', TOP.slice(cut).replace('<div class="phone">', ''));
  phone.insertAdjacentHTML('beforeend', TAIL);
})();
