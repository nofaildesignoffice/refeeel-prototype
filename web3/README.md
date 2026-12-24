# COMMEL 웹 v3 — 화면과 주소

클릭 프로토타입이다. 화면 하나가 파일 하나고, 파일 이름이 곧 주소다.
개발로 옮길 때 파일 이름을 그대로 라우트로 쓰면 된다.

## 파일 짜임

```
web3/
  index.html        홈
  membership.html   멤버십
  class.html        브랜딩 클래스 랜딩
  find.html         코킷 찾기
  nakta.html        낙타AI
  insight.html      인사이트
  kit.html          코킷 읽기
  my.html           내 코킷과 설정
  login.html        로그인 · 약관 · 온보딩
  assets/
    style.css       디자인 한 벌 (토큰은 :root 에 모여 있다)
    layout.js       상단바 · 점프바 · 알림창 · 바닥글 · 시트
    app.js          화면 동작과 예시 데이터
    login-glass.jpg
```

`layout.js` 가 모든 페이지에 같은 껍데기를 넣는다. 상단바를 고치려면 이 파일만 고친다.
Next.js 로 옮기면 이 파일이 `app/layout.tsx` 자리다.

## 주소표

| 파일 | 주소 | 화면 | 누가 보나 |
|---|---|---|---|
| index.html | `/` | 홈 | 모두 |
| membership.html | `/membership` | 멤버십 | 모두 |
| class.html | `/class/branding` | 브랜딩 클래스 랜딩 | 모두 |
| find.html | `/find` | 코킷 찾기 | 모두 |
| find.html?go=scr-series | `/series/[id]` | 시리즈 상세 | 산 사람 |
| nakta.html | `/nakta` | 낙타AI 첫 화면 | 로그인 |
| nakta.html?go=scr-chatstart | `/nakta/new` | 대화 시작 | 로그인 |
| nakta.html?go=scr-chatroom | `/nakta/[id]` | 대화 | 로그인 |
| insight.html | `/insight` | 인사이트 | 로그인 |
| insight.html?go=scr-reader | `/insight/reader` | 모아보기 리더 | 로그인 |
| insight.html?go=scr-notekit | `/insight/[kitId]` | 코킷별 기록 | 로그인 |
| kit.html | `/kit/[id]` | 코킷 뷰어 | 구독 (무료 편은 모두) |
| kit.html?go=scr-done | `/kit/[id]/done` | 완독 직후 | 구독 |
| my.html | `/my` | 내 코킷 | 로그인 |
| my.html?go=scr-orders | `/my/orders` | 이용내역 | 로그인 |
| my.html?go=scr-sub | `/my/subscription` | 구독 관리 | 구독 |
| my.html?go=scr-pay | `/my/payment` | 결제 수단 | 구독 |
| my.html?go=scr-unsub | `/my/subscription/cancel` | 구독 해지 | 구독 |
| my.html?go=scr-unsub-done | `/my/subscription/cancel/done` | 해지 완료 | 구독 |
| my.html?go=scr-interest | `/my/interests` | 관심사 | 로그인 |
| my.html?go=scr-settings | `/my/settings` | 설정 | 로그인 |
| my.html?go=scr-notiset | `/my/settings/notifications` | 알림 설정 | 로그인 |
| my.html?go=scr-read | `/my/settings/reading` | 읽기 설정 | 로그인 |
| my.html?go=scr-lang | `/my/settings/language` | 언어 | 로그인 |
| my.html?go=scr-account | `/my/settings/account` | 계정 | 로그인 |
| my.html?go=scr-legal | `/legal` | 약관 및 정책 | 모두 |
| my.html?go=scr-doc | `/legal/[doc]` | 약관 본문 | 모두 |
| my.html?go=scr-help | `/help` | 문의하기 | 모두 |
| my.html?go=scr-ask | `/help/new` | 문의 남기기 | 로그인 |
| my.html?go=scr-ask-done | `/help/new/done` | 문의 접수 완료 | 로그인 |
| my.html?go=scr-leave | `/my/leave` | 회원탈퇴 | 로그인 |
| my.html?go=scr-leave-done | `/my/leave/done` | 탈퇴 완료 | 로그인 |
| login.html | `/login` | 로그인 | 비로그인 |
| login.html?go=scr-agree | `/login/agree` | 약관 동의 | 가입 중 |
| login.html?go=scr-ob1 … scr-ob6 | `/onboarding/1` … `/6` | 온보딩 여섯 걸음 | 가입 중 |
| (레이아웃) | `/notifications` | 알림 | 로그인 |

설정 화면들은 넓은 화면에서 내 코킷 위에 창으로 뜬다. 그래서 한 파일에 같이 두었다.
개발에서는 위 표의 주소대로 쪼개고, 창으로 띄우는 건 라우트를 가로채는 방식으로 하면 된다.
알림은 종을 누르면 어느 장에서든 떠야 해서 레이아웃에 두었다.

## 장 사이를 오갈 때

`app.js` 끝에 주소표(`ROUTE`)가 있다. 이 장에 없는 화면을 열라고 하면 그 장을 연다.
`?go=` 로 들어오면 그 화면을 바로 편다.
보유·무료 같은 시연 상태는 `sessionStorage` 에 담아 장이 바뀌어도 잇는다.
점프바(왼쪽 아래 '화면 이동')로 어느 화면이든 바로 열 수 있다.
