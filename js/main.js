'use strict';

const statusElement = document.querySelector('#status-check');

if (statusElement) {
  statusElement.textContent = 'CSS 및 JavaScript(defer) 연결 성공!';
}

console.log('main.js 로드 완료!');
