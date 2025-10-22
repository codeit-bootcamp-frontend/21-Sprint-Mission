# 판다마켓

중고거래 플랫폼

배포: https://sprint.boolean.kr/

---

## 파일 구조

```
assets/
  css/
    - reset.css      Meyer's Reset
    - font.css       ROKAFSans 폰트
    - style.css      메인 스타일
  fonts/             ROKAFSans woff
  img/               이미지
  js/
    - script.js      비어있음

index.html           완성
items.html           빈 템플릿
login.html           빈 템플릿
faq.html             빈 템플릿
privacy.html         빈 템플릿
```

---

## HTML

### index.html

```
header - sticky 헤더, 로고 + 로그인
main
  - 배너 (히어로)
  - 기능 소개 3개 (Hot/Search/Register)
  - 배너
footer - 링크, SNS
```

배너 grid로 텍스트/이미지 2컬럼
기능 카드 이미지 55%, 텍스트 45%
Search만 reverse로 좌우 반전

---

## CSS

### 변수

```css
--side-space: clamp(20px, 10vw, 200px)
--max-width: 1920px
--color-primary: #3692FF
--color-hero-bg: #CFE5FF
--color-footer-bg: #111827
```

clamp() 거의 모든 사이즈에 사용
미디어쿼리 없음

폰트: Pretendard Variable (CDN) + ROKAFSans (로고)
레이아웃: grid + flexbox
container로 1920px 제한

---

## 현재 상태

완성: index.html
미완: items, login, faq, privacy
JS 없음
