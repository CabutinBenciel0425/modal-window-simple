'use strict';
const button = document.querySelectorAll('.show-modal');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeModal = document.querySelector('.close-modal');

function addClass() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

function removeClass() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}

button.forEach(btn => {
  btn.addEventListener('click', removeClass);
});

[closeModal, overlay].forEach(item => item.addEventListener('click', addClass));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    addClass();
  }
});
