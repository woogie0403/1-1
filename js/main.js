'use strict';

// 스크롤 기준값 (README에 명시할 기준 상수)
const HEADER_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

// DOM 요소 선택
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const scrollTopBtn = document.querySelector('#scroll-top-btn');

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

// 이벤트 연결 및 초기 실행
const init = () => {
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
