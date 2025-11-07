const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('[data-tab-target]');
const threadButtons = document.querySelectorAll('.list-item');

function setActiveTab(target) {
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === target;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle('hidden', panel.dataset.tabTarget !== target);
  });
}

function setActiveThread(target) {
  threadButtons.forEach((btn) => {
    const isActive = btn.dataset.thread === target;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'true');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
});

threadButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveThread(btn.dataset.thread);
  });
});

// 键盘交互增强
document.addEventListener('keydown', (event) => {
  if (event.target.matches('.tab-button') && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault();
    const buttons = Array.from(tabButtons);
    const currentIndex = buttons.indexOf(event.target);
    if (currentIndex !== -1) {
      const offset = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (currentIndex + offset + buttons.length) % buttons.length;
      const nextButton = buttons[nextIndex];
      nextButton.focus();
      nextButton.click();
    }
  }
});

// 初始化状态
setActiveTab('overview');
setActiveThread('thread-1');
