'use strict';

// 상수 정의
const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const THEME_STORAGE_KEY = 'portfolio-theme';
const INTERSECTION_THRESHOLD = 0.2;
const GITHUB_USERNAME = 'woogie0403';
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 애플리케이션 상태 (이벤트 -> 상태 변경 -> 화면 업데이트)
const appState = {
  theme: 'light',
  projectsStatus: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  projects: [],
  projectsError: '',
  formErrors: {
    name: '',
    email: '',
    message: '',
  },
  formSubmitted: false,
  formStatusMessage: '',
};

// DOM 요소 선택
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const themeToggleBtn = document.querySelector('#theme-toggle');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const scrollTopBtn = document.querySelector('#scroll-top-btn');
const fadeSections = document.querySelectorAll('.fade-in');
const projectsContainer = document.querySelector('#projects-container');
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const messageInput = document.querySelector('#contact-message');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formStatus = document.querySelector('#form-status');

// 유틸리티: HTML 특수문자 이스케이프 (외부 API 문자열 안전 삽입)
const escapeHtml = (text) => {
  const str = String(text ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// 1. 모바일 햄버거 메뉴 토글 & 닫기
const toggleMobileMenu = () => {
  if (!navMenu || !hamburgerBtn) return;

  const isActive = navMenu.classList.toggle('active');
  hamburgerBtn.classList.toggle('active', isActive);
  hamburgerBtn.setAttribute('aria-expanded', String(isActive));
  hamburgerBtn.setAttribute('aria-label', isActive ? '메뉴 닫기' : '메뉴 열기');
};

const closeMobileMenu = () => {
  if (!navMenu || !hamburgerBtn) return;

  navMenu.classList.remove('active');
  hamburgerBtn.classList.remove('active');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
  hamburgerBtn.setAttribute('aria-label', '메뉴 열기');
};

// 2. 부드러운 스크롤 이동
const handleSmoothScroll = (event) => {
  const targetId = event.currentTarget.getAttribute('href');
  if (!targetId || targetId === '#') return;

  const targetSection = document.querySelector(targetId);
  if (!targetSection) return;

  event.preventDefault();
  targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  closeMobileMenu();
};

// 3. 스크롤 위치에 따른 헤더 스타일 & 탑 버튼 표시 전환
const handleScroll = () => {
  const currentScrollY = window.scrollY;

  if (header) {
    header.classList.toggle('scrolled', currentScrollY >= HEADER_SCROLL_THRESHOLD);
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', currentScrollY >= SCROLL_TOP_THRESHOLD);
  }
};

// 4. 맨 위로 이동
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 5. 다크 모드 상태 관리 및 화면 렌더링
const renderTheme = () => {
  const isDark = appState.theme === 'dark';

  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
    );
  }
};

const setTheme = (nextTheme) => {
  appState.theme = nextTheme === 'dark' ? 'dark' : 'light';

  try {
    localStorage.setItem(THEME_STORAGE_KEY, appState.theme);
  } catch (error) {
    console.warn('localStorage에 테마를 저장할 수 없습니다:', error);
  }

  renderTheme();
};

const toggleTheme = () => {
  const nextTheme = appState.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
};

const initTheme = () => {
  let savedTheme = 'light';

  try {
    const storedValue = localStorage.getItem(THEME_STORAGE_KEY);
    if (storedValue === 'dark' || storedValue === 'light') {
      savedTheme = storedValue;
    }
  } catch (error) {
    console.warn('localStorage에서 테마를 불러올 수 없습니다:', error);
  }

  appState.theme = savedTheme;
  renderTheme();
};

// 6. 스크롤 등장 애니메이션 (IntersectionObserver)
const initScrollAnimation = () => {
  if (fadeSections.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    fadeSections.forEach((section) => section.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: INTERSECTION_THRESHOLD }
  );

  fadeSections.forEach((section) => observer.observe(section));
};

// 7. GitHub API 연동 및 상태별 UI 렌더링
const createProjectCardHtml = (repo) => {
  const { name, description, html_url, stargazers_count, language, updated_at } = repo;
  const safeName = escapeHtml(name);
  const safeDesc = escapeHtml(description || '저장소 설명이 등록되어 있지 않습니다.');
  const safeLanguage = escapeHtml(language || '기타');
  const updatedDate = updated_at
    ? new Date(updated_at).toLocaleDateString('ko-KR')
    : '';

  return `
    <article class="project-card">
      <div>
        <h3 class="project-title">${safeName}</h3>
        <p class="project-description">${safeDesc}</p>
      </div>
      <div>
        <div class="project-meta">
          <span class="project-language">${safeLanguage}</span>
          <span>⭐ ${stargazers_count}</span>
        </div>
        <div class="project-footer">
          <span>${updatedDate}</span>
          <a
            href="${escapeHtml(html_url)}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub 보기 →
          </a>
        </div>
      </div>
    </article>
  `;
};

const renderProjects = () => {
  if (!projectsContainer) return;

  if (appState.projectsStatus === 'loading') {
    projectsContainer.innerHTML = `
      <div class="projects-state">
        <div class="spinner" aria-hidden="true"></div>
        <p>프로젝트를 불러오는 중...</p>
      </div>
    `;
    return;
  }

  if (appState.projectsStatus === 'error') {
    projectsContainer.innerHTML = `
      <div class="projects-state error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <span class="projects-state-detail">${escapeHtml(appState.projectsError)}</span>
        <button type="button" id="retry-projects-btn" class="btn btn-outline">다시 시도</button>
      </div>
    `;

    const retryBtn = document.querySelector('#retry-projects-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', fetchProjects);
    }
    return;
  }

  if (appState.projectsStatus === 'empty' || appState.projects.length === 0) {
    projectsContainer.innerHTML = `
      <div class="projects-state">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  projectsContainer.innerHTML = appState.projects
    .map((repo) => createProjectCardHtml(repo))
    .join('');
};

const fetchProjects = async () => {
  appState.projectsStatus = 'loading';
  appState.projectsError = '';
  renderProjects();

  try {
    const response = await fetch(GITHUB_REPOS_URL);

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('GitHub API 요청 제한(시간당 60회)에 도달했습니다.');
      }
      throw new Error(`HTTP 오류 상태 코드: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      appState.projects = [];
      appState.projectsStatus = 'empty';
    } else {
      appState.projects = data;
      appState.projectsStatus = 'success';
    }
  } catch (error) {
    console.error('GitHub 저장소 조회 실패:', error);
    appState.projects = [];
    appState.projectsStatus = 'error';
    appState.projectsError = error.message || '네트워크 연결을 확인해 주세요.';
  }

  renderProjects();
};

// 8. Contact 폼 유효성 검사 및 상태 렌더링
const validateFormField = (fieldName, value) => {
  const trimmed = String(value ?? '').trim();

  if (fieldName === 'name') {
    return trimmed === '' ? '이름을 입력해 주세요.' : '';
  }

  if (fieldName === 'email') {
    if (trimmed === '') {
      return '이메일을 입력해 주세요.';
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      return '올바른 이메일 형식을 입력해 주세요. (예: name@example.com)';
    }
    return '';
  }

  if (fieldName === 'message') {
    return trimmed === '' ? '메시지를 입력해 주세요.' : '';
  }

  return '';
};

const renderFormValidation = () => {
  const fieldPairs = [
    { input: nameInput, errorEl: nameError, message: appState.formErrors.name },
    { input: emailInput, errorEl: emailError, message: appState.formErrors.email },
    { input: messageInput, errorEl: messageError, message: appState.formErrors.message },
  ];

  fieldPairs.forEach(({ input, errorEl, message }) => {
    const hasError = message !== '';
    if (input) {
      input.classList.toggle('invalid', hasError);
      input.setAttribute('aria-invalid', String(hasError));
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  });

  if (formStatus) {
    formStatus.textContent = appState.formStatusMessage;
    formStatus.classList.toggle('success', appState.formSubmitted);
    formStatus.classList.toggle(
      'error',
      !appState.formSubmitted && appState.formStatusMessage !== ''
    );
  }
};

const handleFormInput = (event) => {
  const { name, value } = event.target;
  if (!(name in appState.formErrors)) return;

  appState.formErrors[name] = validateFormField(name, value);
  appState.formSubmitted = false;
  appState.formStatusMessage = '';
  renderFormValidation();
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  if (!nameInput || !emailInput || !messageInput) return;

  appState.formErrors = {
    name: validateFormField('name', nameInput.value),
    email: validateFormField('email', emailInput.value),
    message: validateFormField('message', messageInput.value),
  };

  const hasAnyError = Object.values(appState.formErrors).some((msg) => msg !== '');

  if (hasAnyError) {
    appState.formSubmitted = false;
    appState.formStatusMessage = '입력 항목을 다시 확인해 주세요.';
    renderFormValidation();

    const firstInvalidInput = [nameInput, emailInput, messageInput].find((input) =>
      input.classList.contains('invalid')
    );
    if (firstInvalidInput) {
      firstInvalidInput.focus();
    }
    return;
  }

  appState.formSubmitted = true;
  appState.formStatusMessage = '문의가 성공적으로 접수되었습니다! 감사합니다.';
  if (contactForm) {
    contactForm.reset();
  }
  renderFormValidation();
};

// 이벤트 연결 및 초기 실행
const init = () => {
  initTheme();
  initScrollAnimation();
  fetchProjects();

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  anchorLinks.forEach((link) => {
    link.addEventListener('click', handleSmoothScroll);
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', scrollToTop);
  }

  [nameInput, emailInput, messageInput].forEach((input) => {
    if (input) {
      input.addEventListener('input', handleFormInput);
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();
};

init();
