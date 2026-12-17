# 김재욱 포트폴리오 웹사이트 (나를 소개하는 웹페이지)

> 외부 라이브러리 없이 **순수 HTML5, CSS3, JavaScript(ES6+)**만으로 제작한 반응형 개인 포트폴리오 웹사이트입니다.  
> React 등 프레임워크 학습 전 단계로서 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름과 **비동기 API 상태 처리(로딩/성공/에러/빈 상태)**를 바닐라 JavaScript로 직접 설계·구현했습니다.

---

## 목차
1. [프로젝트 소개 및 배포 URL](#1-프로젝트-소개-및-배포-url)
2. [사용 기술 및 제약 사항 준수](#2-사용-기술-및-제약-사항-준수)
3. [주요 구현 기능 및 기준값](#3-주요-구현-기능-및-기준값)
4. [폴더 구조 및 시스템 아키텍처](#4-폴더-구조-및-시스템-아키텍처)
5. [과제 목표 핵심 정리](#5-과제-목표-핵심-정리)
   - [Q1. HTML 시맨틱 태그 사용 이유와 구조 설계 기준](#q1-html-시맨틱-태그-사용-이유와-구조-설계-기준)
   - [Q2. CSS Flexbox와 Grid의 차이 및 선택 기준](#q2-css-flexbox와-grid의-차이-및-선택-기준)
   - [Q3. querySelector DOM 선택과 addEventListener 이벤트 연결 흐름](#q3-queryselector-dom-선택과-addeventlistener-이벤트-연결-흐름)
   - [Q4. 화살표 함수와 구조분해 할당 및 배열 메서드 활용](#q4-화살표-함수와-구조분해-할당-및-배열-메서드-활용)
   - [Q5. fetch와 async await 비동기 데이터 조회 및 상태별 UI 표현](#q5-fetch와-async-await-비동기-데이터-조회-및-상태별-ui-표현)
   - [Q6. 이벤트에서 상태 변경 및 DOM 업데이트 연결 흐름](#q6-이벤트에서-상태-변경-및-dom-업데이트-연결-흐름)
6. [실행 화면 스크린샷](#6-실행-화면-스크린샷)
7. [로컬 실행 방법](#7-로컬-실행-방법)

---

## 1. 프로젝트 소개 및 배포 URL
* **과제명**: 나를 소개하는 웹페이지 처음부터 만들기 (웹 기초와 프론트엔드)
* **개발자**: 김재욱 (GitHub: [`@woogie0403`](https://github.com/woogie0403))
* **GitHub 저장소**: [https://github.com/woogie0403/1-1](https://github.com/woogie0403/1-1)
* **GitHub Pages 배포 URL**: [https://woogie0403.github.io/1-1/](https://woogie0403.github.io/1-1/)
* **프로젝트 목적**:
  * React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리 없이 브라우저 기본 언어(HTML/CSS/JS)만으로 반응형 포트폴리오 완성
  * 모바일 퍼스트 반응형 레이아웃, 인터랙티브 UI, `localStorage` 상태 유지, GitHub REST API 비동기 연동 및 예외(403 레이트 리밋 포함) 처리 구현
  * 모든 핵심 기능을 **단방향 상태 관리 흐름(이벤트 → 상태 → 렌더링)**으로 구조화하여 유지보수성과 코드 설명 가능성 확보

---

## 2. 사용 기술 및 제약 사항 준수
* **Markup**: HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `alt`, `<label for>`-`id`, `aria-*`)
* **Styling**: CSS3 (`:root` & `[data-theme="dark"]` CSS 변수, Flexbox, CSS Grid `auto-fit`/`minmax`, 모바일 퍼스트 `@media (min-width: 768px)` / `(min-width: 1024px)`)
* **Scripting**: Vanilla JavaScript ES6+ (`const`/`let`, `defer`, `addEventListener`, `IntersectionObserver`, `localStorage`, `fetch` + `async/await`, `try/catch`, `map`/`forEach`, 구조분해 할당, 템플릿 리터럴)
* **External API & Deploy**: GitHub REST API (`/users/woogie0403/repos`), Git & GitHub Pages

| 제약 항목 | 준수 여부 | 구현 방식 |
| :--- | :---: | :--- |
| React, Vue, jQuery, Bootstrap, Tailwind 등 외부 라이브러리 금지 | 준수 | 순수 HTML / CSS / Vanilla JS만 사용 (외부 CDN 0건) |
| `var` 대신 `const`, `let`만 사용 | 준수 | 전체 JS 코드에서 `var` 0건 |
| HTML 인라인 `onclick` 금지 | 준수 | `addEventListener`로만 이벤트 바인딩 |
| HTML / JS 인라인 스타일(`style="..."`) 금지 | 준수 | CSS 변수 및 `classList`·`data-theme` 속성으로 제어 |
| `<script defer>` 연결 & 최신 Chrome/Edge 정상 동작 | 준수 | `defer` 연결 및 콘솔 런타임 오류 0건 |

---

## 3. 주요 구현 기능 및 기준값

### 구현 기능 요약
1. **시맨틱 6개 섹션**: Hero, About, Skills, Projects, Contact, Footer 및 섹션 이동 앵커 링크
2. **모바일 퍼스트 반응형 레이아웃**: 기본 모바일(1열, 햄버거 버튼) → 태블릿(`768px`, 2열, 가로 메뉴) → 데스크톱(`1024px`, 3열)
3. **인터랙티브 UI**:
   * 모바일 햄버거 메뉴 토글 (`classList.toggle('active')`)
   * 앵커 클릭 시 부드러운 스크롤 이동 (`event.preventDefault()`, `scrollIntoView`)
   * 스크롤 위치에 따른 헤더 배경색 변경 & 스크롤 탑(`↑`) 버튼 노출/이동
   * `IntersectionObserver` 기반 섹션 등장 애니메이션 (`prefers-reduced-motion` 배려 포함)
4. **다크 모드 상태 유지**: `[data-theme="dark"]` 변수 전환 및 `localStorage` 저장으로 새로고침 후 유지
5. **GitHub API 비동기 연동**: `woogie0403` 공개 저장소 최대 6개 최신순 조회 + 로딩/성공/에러(`403` 포함 + 재시도)/빈 상태 UI
6. **Contact 폼 UX**: 공백(`.trim()`)·필수값·정규표현식 이메일 검증, `input` 실시간 피드백, `submit` 시 `event.preventDefault()` 및 접수 성공 메시지 표시

### 인터랙션 기준값 설정
| 기능 | 설정 상수 (`js/main.js`) | 기준값 |
| :--- | :--- | :--- |
| 네비게이션 스크롤 배경색 변경 | `HEADER_SCROLL_THRESHOLD` | `60px` 이상 |
| 스크롤 탑(`↑`) 버튼 노출 | `SCROLL_TOP_THRESHOLD` | `300px` 이상 |
| 스크롤 등장 애니메이션 임계값 | `INTERSECTION_THRESHOLD` | `0.2` (요소 20% 노출 시) |

---

## 4. 폴더 구조 및 시스템 아키텍처

### 폴더 구조
```text
.
├── index.html                   # 시맨틱 HTML5 메인 페이지 (6개 섹션)
├── README.md                    # 프로젝트 개요, 아키텍처 및 평가 발표용 정리
├── css/
│   └── style.css                # 디자인 토큰(:root/dark), Flex/Grid, 모바일 퍼스트 반응형
├── js/
│   └── main.js                  # 상태 관리(appState), 이벤트, API 연동, 폼 검증
├── images/
│   └── profile.svg              # 프로필 아바타 이미지
└── docs/
    └── screenshots/
        ├── desktop.png          # 데스크톱(1280px) 실행 스크린샷
        ├── mobile.png           # 모바일(375px) 실행 스크린샷
        └── dark_mode.png        # 다크 모드 실행 스크린샷
```

### 전체 시스템 구성도
HTML(구조), CSS(표현·디자인 토큰), JavaScript(상태·이벤트·비동기 통신) 3계층을 분리하고, 브라우저 API(`localStorage`, `IntersectionObserver`) 및 `GitHub REST API`와 연동합니다.

```mermaid
flowchart TD
    User["사용자 (모바일 / 태블릿 / 데스크톱 브라우저)"]

    subgraph Frontend["클라이언트 (순수 HTML / CSS / JS)"]
        HTML["index.html (시맨틱 마크업 6개 섹션)"]
        CSS["css/style.css (:root / dark 변수, Flex, Grid, 미디어 쿼리)"]
        JS["js/main.js (이벤트 핸들러, appState, 렌더러)"]
    end

    subgraph External["브라우저 API 및 외부 서비스"]
        Storage["localStorage (다크 모드 상태 영속화)"]
        Observer["IntersectionObserver (스크롤 등장 감지)"]
        GitHubAPI["GitHub REST API (/users/woogie0403/repos)"]
    end

    User -->|"클릭 / 스크롤 / 입력 / 제출"| HTML
    HTML -->|"defer 로드"| JS
    CSS -->|"스타일 및 테마 변수 적용"| HTML
    JS -->|"classList / data-theme / DOM 업데이트"| HTML
    JS <-->|"getItem / setItem"| Storage
    JS <-->|"threshold 0.2 관찰"| Observer
    JS <-->|"fetch + async/await (HTTPS JSON)"| GitHubAPI
```

### 상태 기반 단방향 데이터 흐름 (`js/main.js`)
UI를 직접 여기저기 수정하지 않고, 중앙 상태 객체(`appState`)를 변경한 뒤 전용 렌더링 함수(`render*`)를 호출하는 구조로 설계했습니다.

```mermaid
flowchart LR
    Event["사용자 이벤트 (click / input / submit / 초기 로드)"]
    Handler["이벤트 핸들러 (toggleTheme / fetchProjects / handleFormInput)"]
    State["appState 상태 변경 (theme / projectsStatus / formErrors)"]
    Render["렌더링 함수 (renderTheme / renderProjects / renderFormValidation)"]
    DOM["DOM 업데이트 (data-theme / innerHTML / textContent / classList)"]

    Event --> Handler --> State --> Render --> DOM
```

---

## 5. 과제 목표 핵심 정리

> 평가 시 바로 설명할 수 있도록 과제 목표 6개 항목을 실제 코드 근거와 함께 정리했습니다.

### Q1. HTML 시맨틱 태그 사용 이유와 구조 설계 기준
* **시맨틱 태그를 사용하는 이유**:
  1. **웹 접근성(Accessibility)**: 스크린 리더 등 보조 기기가 페이지의 머리말, 주 메뉴, 핵심 본문, 꼬리말을 정확히 구분해 안내할 수 있습니다.
  2. **검색엔진 최적화(SEO)**: 검색 크롤러가 문서의 핵심 콘텐츠 영역(`<main>`, `<section>`, `<article>`)과 제목 계층(`h1`~`h3`)을 명확히 파악합니다.
  3. **유지보수성과 가독성**: `<div>`가 중첩된 코드보다 태그 이름만으로 영역의 역할을 즉시 파악할 수 있습니다.
* **본 프로젝트의 구조 설계 기준 (`index.html`)**:
  * **문서 큰 틀**: `<header>`(상단 고정 바) → `<main>`(핵심 본문) → `<footer>`(저작권·소셜 링크) 3단 구조로 분리했습니다.
  * **탐색 영역**: `<header>` 내부에 `<nav aria-label="주 메뉴">`를 배치해 각 섹션 앵커 링크(`#hero`~`#contact`)를 명확히 묶었습니다.
  * **주제별 구획(`<section>`) vs 독립 콘텐츠(`<article>`)**:
    * `<section>`: 페이지의 주제 단위인 **Hero, About, Skills, Projects, Contact** 5개 구획에 사용했습니다.
    * `<article>`: 개별적으로 떼어내도 하나의 완전한 정보 카드가 되는 **각 Skill 카드**와 **GitHub 저장소 프로젝트 카드**에 사용했습니다.
  * **접근성 보강**: 프로필 이미지는 `<figure>` + 의미 있는 `alt`로 감싸고, Contact 폼의 모든 입력 필드는 `<label for="...">`와 `id`를 1:1 매칭했으며, 동적 상태 변화 영역에 `aria-live="polite"`를 적용했습니다.

---

### Q2. CSS Flexbox와 Grid의 차이 및 선택 기준
* **핵심 차이**:
  * **Flexbox (1차원 레이아웃)**: 가로(행) **또는** 세로(열) 한 축을 기준으로 아이템 정렬·간격 분배에 최적화되어 있습니다.
  * **CSS Grid (2차원 레이아웃)**: 행과 열의 격자를 동시에 정의해 카드 목록이나 대시보드처럼 규칙적인 다열 구조를 만드는 데 최적화되어 있습니다.
* **본 프로젝트의 선택 기준 (`css/style.css`)**:
  * **Flexbox를 선택한 곳**:
    * `.navbar`: 로고(`margin-right: auto`)를 왼쪽에, 메뉴와 버튼을 오른쪽에 한 줄로 정렬
    * `.about-content`: 모바일에서는 세로(`flex-direction: column`), 태블릿(`768px+`)에서는 사진과 소개글을 가로(`row`) 배치
    * `.footer-content`, `.hero-buttons`, `.project-meta`: 1차원 행 정렬과 양끝 배치(`justify-content: space-between`)
  * **CSS Grid를 선택한 곳**:
    * `.projects-grid`: `grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr))`를 사용해 카드 개수와 화면 너비에 따라 별도 계산 없이 1~3열로 자동 재배치
    * `.skills-grid`: 모바일 1열 → 태블릿(`768px`) 2열 → 데스크톱(`1024px`) 3열로 균등한 카드 격자 구성

---

### Q3. querySelector DOM 선택과 addEventListener 이벤트 연결 흐름
* **동작 흐름 (`index.html` → `js/main.js`)**:
  1. **DOM 준비 보장 (`defer`)**: `<script src="./js/main.js" defer></script>`로 연결해 HTML 파싱이 완료되어 DOM 트리가 모두 만들어진 직후 스크립트가 실행되도록 보장합니다.
  2. **DOM 선택 (`querySelector` / `querySelectorAll`)**: 파일 상단에서 CSS 선택자로 제어할 요소를 한 번에 캐싱합니다(예: `#header`, `#nav-menu`, `#hamburger-btn`, `a[href^="#"]`, `.fade-in`, `#contact-form`).
  3. **이벤트 연결 (`addEventListener`)**: HTML 인라인 `onclick`을 쓰지 않고, `init()` 함수에서 각 요소에 `click`, `scroll`, `input`, `submit` 리스너를 일괄 바인딩합니다.
  4. **기본 동작 제어 및 DOM 갱신**: 앵커 클릭·폼 제출 시 `event.preventDefault()`로 기본 점프/새로고침을 막고, 인라인 `style` 조작 대신 `classList.add/remove/toggle`, `textContent`, `innerHTML`, `setAttribute`로 화면을 갱신합니다.

---

### Q4. 화살표 함수와 구조분해 할당 및 배열 메서드 활용
* **화살표 함수 (`=>`)**:
  * **필요성**: 콜백 함수를 간결하게 표현하고 불필요한 `this` 바인딩 혼란을 방지합니다.
  * **활용**: 모든 이벤트 핸들러(`toggleMobileMenu`, `handleScroll`), 비동기 함수(`fetchProjects`), 배열 콜백에 일관되게 사용했습니다.
* **구조분해 할당 (`{ ... }`)**:
  * **필요성**: 객체나 이벤트 대상에서 필요한 속성만 한 줄로 추출해 `repo.name`, `repo.html_url` 같은 반복 접근을 줄이고 가독성을 높입니다.
  * **활용**:
    * `createProjectCardHtml(repo)`에서 `const { name, description, html_url, stargazers_count, language, updated_at } = repo;`
    * `handleFormInput(event)`에서 `const { name, value } = event.target;`
    * `renderFormValidation()`에서 `fieldPairs.forEach(({ input, errorEl, message }) => ...)`
* **배열 메서드 (`map`, `forEach`, `filter` 등)**:
  * **`map()` (데이터 → UI 변환)**: 원본 배열을 건드리지 않고 각 데이터를 새로운 값으로 1:1 변환할 때 사용합니다. 본 프로젝트에서는 `appState.projects.map((repo) => createProjectCardHtml(repo)).join('')`로 GitHub JSON 배열을 HTML 카드 문자열로 변환했습니다.
  * **`forEach()` (반복 부수 효과)**: 여러 DOM 요소에 이벤트 리스너를 붙이거나(`anchorLinks.forEach(...)`, `[nameInput, emailInput, messageInput].forEach(...)`), `IntersectionObserver`에 섹션을 등록할 때 사용했습니다.
  * **`some()` / `find()`**: 폼 검증 에러 존재 여부 판별(`some`) 및 첫 번째 오류 입력창 포커스 이동(`find`)에 활용했습니다.
  * **`filter()` (조건 필터링 개념)**: 원본 배열을 유지한 채 특정 조건을 만족하는 항목만 새 배열로 추출할 때 사용합니다(예: 언어별 프로젝트 필터링 확장 시 `appState.projects.filter((repo) => repo.language === selectedLang)` 형태 적용 가능).

---

### Q5. fetch와 async await 비동기 데이터 조회 및 상태별 UI 표현
* **비동기 요청과 에러 방어 (`fetchProjects()`)**:
  * 외부 API 통신은 응답 시간이 불확실하므로 `async/await`로 비동기 코드를 동기식처럼 읽기 쉽게 작성했습니다.
  * **중요 포인트 (`if (!response.ok)`)**: `fetch`는 네트워크 단절 시에만 예외를 던지고, **HTTP `403`(GitHub 비인증 시간당 60회 레이트 리밋 초과)이나 `404`**는 예외를 던지지 않습니다. 따라서 `if (!response.ok)`를 직접 검사해 `403` 전용 안내 메시지를 담아 `throw new Error(...)`를 발생시키고, 이를 `try/catch`가 잡아 에러 상태로 전환합니다.
* **4가지 상태별 UI 분기 (`renderProjects()`)**:
  1. **로딩 상태 (`'loading'`)**: 요청 직전 상태를 `'loading'`으로 전환해 CSS `@keyframes spin` 스피너와 `"프로젝트를 불러오는 중..."` 문구 표시
  2. **성공 상태 (`'success'`)**: `map()`과 템플릿 리터럴로 `<article class="project-card">` 목록 렌더링 (`null` 설명/언어 폴백 및 `escapeHtml()` XSS 방어 포함)
  3. **에러 상태 (`'error'`)**: `"프로젝트를 불러올 수 없습니다."` + 상세 사유 + **`[다시 시도]` 버튼** 렌더링 후 `addEventListener('click', fetchProjects)` 연결
  4. **빈 상태 (`'empty'`)**: 반환 배열이 비어 있는 경우 `"표시할 프로젝트가 없습니다."` 안내 표시

---

### Q6. 이벤트에서 상태 변경 및 DOM 업데이트 연결 흐름
React의 `Event → setState() → Re-render` 패턴을 바닐라 JS에서 `appState`와 `render*()` 함수로 직접 구현한 **3가지 핵심 흐름**입니다.

| 기능 | 1. 사용자 이벤트 (Event) | 2. 상태 변경 (State) | 3. DOM 업데이트 (Render) |
| :--- | :--- | :--- | :--- |
| **다크 모드** | `#theme-toggle` `click` (`toggleTheme`) | `appState.theme` 전환 (`'light'` ↔ `'dark'`) + `localStorage` 저장 | `renderTheme()` → `<html data-theme="dark">` 토글 및 버튼 아이콘(`🌙`/`☀️`)·`aria-pressed` 갱신 |
| **GitHub 프로젝트** | 초기 진입 또는 `[다시 시도]` `click` (`fetchProjects`) | `appState.projectsStatus` (`loading` → `success`/`error`/`empty`), `projects`, `projectsError` 갱신 | `renderProjects()` → 상태에 따라 스피너 / 카드 리스트 / 에러+재시도 버튼 / 빈 안내 렌더링 |
| **Contact 폼 UX** | 입력창 `input` / 폼 `submit` (`handleFormInput`, `handleFormSubmit`) | `appState.formErrors`, `formSubmitted`, `formStatusMessage` 갱신 | `renderFormValidation()` → `.invalid` 테두리, 필드별 에러 문구, 최종 접수 성공 메시지 표시/숨김 |

---

## 6. 실행 화면 스크린샷

| 데스크톱 화면 (`1280px` 라이트) | 모바일 화면 (`375px` 반응형) | 다크 모드 화면 (`1280px` 다크) |
| :---: | :---: | :---: |
| [<img src="./docs/screenshots/desktop.png" width="240" alt="데스크톱 화면">](./docs/screenshots/desktop.png) | [<img src="./docs/screenshots/mobile.png" width="140" alt="모바일 화면">](./docs/screenshots/mobile.png) | [<img src="./docs/screenshots/dark_mode.png" width="240" alt="다크 모드 화면">](./docs/screenshots/dark_mode.png) |
| [원본 보기](./docs/screenshots/desktop.png) | [원본 보기](./docs/screenshots/mobile.png) | [원본 보기](./docs/screenshots/dark_mode.png) |

---

## 7. 로컬 실행 방법
1. 저장소를 클론하거나 프로젝트 폴더를 VS Code로 엽니다.
2. VS Code 확장 **Live Server**를 설치한 뒤 `index.html`에서 **`Open with Live Server`**를 실행합니다.
3. 브라우저(`http://127.0.0.1:5500/index.html`)에서 데스크톱/모바일/다크모드 및 각 인터랙션을 확인합니다.
