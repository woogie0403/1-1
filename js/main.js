'use strict';

// 상수 정의
const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const THEME_STORAGE_KEY = 'portfolio-theme';
const INTERSECTION_THRESHOLD = 0.2;

// 애플리케이션 상태 (이벤트 -> 상태 변경 -> 화면 업데이트)
const appState = {
  theme: 'light',
};

// DOM 요소 선택
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const themeToggleBtn = document.querySelector('#theme-toggle');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const scrollTopBtn = document.querySelector('#scroll-top-btn');
const fadeSections = document.querySelectorAll('.fade-in');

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

// 이벤트 연결 및 초기 실행
const init = () => {
  initTheme();
  initScrollAnimation();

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

  window.addEventListener('scroll', handleScroll);
  handleScroll();
};

init();
