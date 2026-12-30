(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    });
    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'باز کردن منو');
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const initialPlayers = [
    { id: 'fataneh', name: 'فتانه', avatar: 'ف', color: 'avatar-blue', points: 51 },
    { id: 'bahar', name: 'بهار', avatar: 'ب', color: 'avatar-orange', points: 27 },
    { id: 'amir', name: 'امیر', avatar: 'ا', color: 'avatar-green', points: 21 },
    { id: 'arman', name: 'آرمان', avatar: 'آ', color: 'avatar-purple', points: 20 },
    { id: 'maryam', name: 'مریم', avatar: 'م', color: 'avatar-violet', points: 13 },
    { id: 'reza', name: 'رضا', avatar: 'ر', color: 'avatar-sky', points: 10 }
  ];
  let players = initialPlayers.map(player => ({ ...player }));
  const tbody = document.getElementById('demoRows');
  const totalPoints = document.getElementById('totalPoints');
  const leaderName = document.getElementById('leaderName');
  const playerCount = document.getElementById('playerCount');
  const demoMessage = document.getElementById('demoMessage');
  const toast = document.getElementById('toast');
  let toastTimer;
  const fa = value => new Intl.NumberFormat('fa-IR').format(value);

  function renderTable(changedId = null) {
    players.sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'fa'));
    tbody.innerHTML = players.map((player, index) => `
      <tr data-id="${player.id}" class="${player.id === changedId ? 'row-flash' : ''}">
        <td class="rank-cell">${fa(index + 1)}</td>
        <td><span class="table-player"><i class="tiny-avatar ${player.color}">${player.avatar}</i><b>${player.name}</b></span></td>
        <td class="points-cell">${fa(player.points)} <small>XP</small></td>
        <td class="quick-actions">
          <button data-player="${player.id}" data-points="10" aria-label="افزودن ده امتیاز به ${player.name}">+۱۰</button>
          <button data-player="${player.id}" data-points="5" aria-label="افزودن پنج امتیاز به ${player.name}">+۵</button>
          <button data-player="${player.id}" data-points="-3" aria-label="کسر سه امتیاز از ${player.name}">−۳</button>
        </td>
      </tr>`).join('');
    totalPoints.textContent = fa(players.reduce((sum, player) => sum + player.points, 0));
    leaderName.textContent = players[0]?.name || '—';
    playerCount.textContent = fa(players.length);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  tbody.addEventListener('click', event => {
    const button = event.target.closest('button[data-player]');
    if (!button) return;
    const player = players.find(item => item.id === button.dataset.player);
    if (!player) return;
    const change = Number(button.dataset.points);
    const oldRank = players.findIndex(item => item.id === player.id) + 1;
    const appliedChange = Math.max(0, player.points + change) - player.points;
    if (appliedChange === 0) {
      demoMessage.textContent = `${player.name}: امتیاز نمی‌تواند کمتر از صفر باشد.`;
      showToast('امتیاز نمی‌تواند کمتر از صفر باشد.');
      return;
    }
    player.points += appliedChange;
    renderTable(player.id);
    const newRank = players.findIndex(item => item.id === player.id) + 1;
    const changeLabel = appliedChange > 0 ? `+${fa(appliedChange)}` : `−${fa(Math.abs(appliedChange))}`;
    const rankMessage = newRank < oldRank ? ` و صعود به رتبه ${fa(newRank)}` : newRank > oldRank ? ` و سقوط به رتبه ${fa(newRank)}` : '';
    demoMessage.textContent = `${player.name}: ${changeLabel} امتیاز${rankMessage}`;
    showToast(`${changeLabel} امتیاز برای ${player.name} ثبت شد${rankMessage}`);
  });

  document.getElementById('resetDemo')?.addEventListener('click', () => {
    players = initialPlayers.map(player => ({ ...player }));
    renderTable();
    demoMessage.textContent = 'جدول به وضعیت اولیه بازگشت.';
    showToast('پیش‌نمایش به حالت اولیه بازگشت.');
  });

  renderTable();
})();
