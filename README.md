# 💻 김재욱 포트폴리오 웹사이트 (나를 소개하는 웹페이지)

순수 **HTML5, CSS3, JavaScript(ES6+)**만 사용하여 제작한 반응형 개인 포트폴리오 웹사이트입니다.  
React 등 프레임워크 학습 전 단계로서 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"**로 이어지는 웹의 핵심 동작 원리와 비동기 API 상태 처리를 직접 구현했습니다.

---

## 🌐 배포 URL
* **GitHub 저장소**: `https://github.com/woogie0403/<저장소-이름>` *(배포 후 최종 URL 반영 예정)*
* **GitHub Pages 배포 URL**: `https://woogie0403.github.io/<저장소-이름>/` *(배포 후 최종 URL 반영 예정)*

---

## 🛠 사용 기술
* **Markup**: HTML5 (시맨틱 태그 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, 웹 접근성 `alt`·`label` `for`-`id`·`aria-*`)
* **Styling**: CSS3 (`:root` & `[data-theme="dark"]` CSS 변수, Flexbox, CSS Grid `auto-fit`/`minmax`, 모바일 퍼스트 `@media (min-width: 768px)` / `(min-width: 1024px)`)
* **Scripting**: Vanilla JavaScript ES6+ (`const`/`let`, `defer`, `addEventListener`, `IntersectionObserver`, `localStorage`, `fetch` + `async/await`, `try/catch`, `map`/`forEach`, 구조분해 할당, 템플릿 리터럴)
* **External API**: GitHub REST API (`https://api.github.com/users/woogie0403/repos`)
* **제약 준수**: 외부 JS/CSS 프레임워크 및 라이브러리 미사용, `var`·`onclick`·인라인 `style` 미사용

---

## ✨ 주요 구현 기능
1. **반응형 레이아웃 (모바일 퍼스트)**: 모바일(`~767px`), 태블릿(`768px~`), 데스크톱(`1024px~`) 환경에 맞춰 내비게이션과 카드 Grid 자동 전환
2. **인터랙티브 UI**:
   * 모바일 햄버거 메뉴 토글 (`classList.toggle('active')`)
   * 앵커 클릭 시 부드러운 스크롤 이동 (`event.preventDefault()`, `scrollIntoView`)
   * 스크롤 위치에 따른 헤더 배경색 변화 & 맨 위로 가기(`↑`) 버튼
   * `IntersectionObserver` 기반 섹션 등장 애니메이션
3. **다크 모드 & 상태 유지**: `data-theme="dark"` 전환 및 `localStorage` 저장으로 새로고침 후에도 테마 유지
4. **GitHub API 연동 및 4대 상태 UI**:
   * 로딩 중(스피너) / 성공(저장소 카드 리스트) / 에러(`403` 레이트 리밋 포함 + `[다시 시도]` 버튼) / 빈 상태 UI 처리
5. **Contact 폼 유효성 검사**: `input` 실시간 검증 및 `submit` 시 필수값·이메일 형식 검사, 필드 근처 에러 메시지 및 접수 성공 메시지 표시

---

## ⚙️ 인터랙션 기준값 설정
| 기능 | 설정 상수 (`js/main.js`) | 기준값 |
| :--- | :--- | :--- |
| 네비게이션 스크롤 스타일 변경 | `HEADER_SCROLL_THRESHOLD` | `60px` 이상 |
| 스크롤 탑(`↑`) 버튼 노출 | `SCROLL_TOP_THRESHOLD` | `300px` 이상 |
| 스크롤 애니메이션 임계값 | `INTERSECTION_THRESHOLD` | `0.2` (요소 20% 노출 시) |

---

## 📂 폴더 구조
```text
.
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.svg
└── docs/
    └── screenshots/
        ├── desktop.png
        ├── mobile.png
        └── dark_mode.png
```

---

## 📸 실행 화면 스크린샷

### 1. 데스크톱 화면
![데스크톱 화면](./docs/screenshots/desktop.png)

### 2. 모바일 화면
![모바일 화면](./docs/screenshots/mobile.png)

### 3. 다크 모드 화면
![다크 모드 화면](./docs/screenshots/dark_mode.png)

---

## 🚀 로컬 실행 방법
1. 저장소를 클론하거나 폴더를 VS Code로 엽니다.
2. VS Code 확장 **Live Server**를 설치한 뒤 `index.html`에서 `Open with Live Server`를 실행합니다.
