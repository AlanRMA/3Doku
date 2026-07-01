import { formatTime } from './timer.js';
import { sanitizeName } from './scoreboard.js';

/**
 * @param {HTMLElement} root
 * @param {{ onClose: () => void, onSaveName: (entryId: number, name: string) => void }} callbacks
 */
export function createVictoryOverlay(root, callbacks) {
  const overlay = document.createElement('div');
  overlay.className = 'victory';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="victory__backdrop"></div>
    <div class="victory__card" role="dialog" aria-modal="true" aria-labelledby="victory-title">
      <p class="victory__eyebrow" data-victory-demo hidden>Modo teste</p>
      <h2 class="victory__title" id="victory-title">Vitória!</h2>
      <div class="victory__rank" data-victory-rank>S</div>
      <p class="victory__rank-label" data-victory-rank-label>Lendário</p>

      <div class="victory__stats">
        <div class="victory__stat">
          <span>Tempo</span>
          <strong data-victory-time>00:00</strong>
        </div>
        <div class="victory__stat">
          <span>Recorde</span>
          <strong data-victory-highscore>—</strong>
        </div>
        <div class="victory__stat">
          <span>Rank</span>
          <strong data-victory-position>#1</strong>
        </div>
      </div>

      <p class="victory__badge" data-victory-record hidden>Novo recorde!</p>

      <form class="victory__name-form" data-victory-name-form>
        <label class="victory__name-label" for="victory-name-input">Suas iniciais</label>
        <div class="victory__name-row">
          <input
            class="victory__name-input"
            id="victory-name-input"
            data-victory-name-input
            type="text"
            maxlength="3"
            autocomplete="off"
            autocapitalize="characters"
            spellcheck="false"
            placeholder="ABC"
          />
          <button class="btn victory__name-save" data-victory-name-save type="submit">
            Salvar
          </button>
        </div>
      </form>

      <section class="victory__board">
        <h3>Ranking</h3>
        <ol class="victory__list" data-victory-list></ol>
      </section>

      <button class="btn btn--primary victory__btn" data-victory-close type="button">Novo puzzle</button>
    </div>
  `;

  root.appendChild(overlay);

  const demoBadge = overlay.querySelector('[data-victory-demo]');
  const rankEl = overlay.querySelector('[data-victory-rank]');
  const rankLabelEl = overlay.querySelector('[data-victory-rank-label]');
  const timeEl = overlay.querySelector('[data-victory-time]');
  const highScoreEl = overlay.querySelector('[data-victory-highscore]');
  const positionEl = overlay.querySelector('[data-victory-position]');
  const recordBadge = overlay.querySelector('[data-victory-record]');
  const listEl = overlay.querySelector('[data-victory-list]');
  const closeBtn = overlay.querySelector('[data-victory-close]');
  const nameForm = overlay.querySelector('[data-victory-name-form]');
  const nameInput = overlay.querySelector('[data-victory-name-input]');

  let currentEntryId = null;
  let currentLeaderboard = [];
  let currentPosition = 1;

  function renderList(leaderboard, position) {
    const currentIndex = position - 1;
    listEl.innerHTML = leaderboard
      .map((entry, index) => {
        const isCurrent = index === currentIndex;
        const initials = entry.name || '—';
        return `<li class="victory__item${isCurrent ? ' victory__item--current' : ''}">
          <span class="victory__place">${index + 1}</span>
          <span class="victory__entry-name">${initials}</span>
          <span class="victory__entry-time">${formatTime(entry.time)}</span>
        </li>`;
      })
      .join('');
  }

  function hide() {
    overlay.hidden = true;
  }

  function show(data, { demo = false } = {}) {
    rankEl.textContent = data.rank.letter;
    rankLabelEl.textContent = data.rank.label;
    rankEl.dataset.rank = data.rank.letter;
    timeEl.textContent = data.timeDisplay;
    highScoreEl.textContent = data.highScoreDisplay;
    positionEl.textContent = `#${data.position}`;
    recordBadge.hidden = !data.isNewRecord;
    demoBadge.hidden = !demo;

    currentEntryId = data.entryId ?? null;
    currentLeaderboard = data.leaderboard;
    currentPosition = data.position;
    nameInput.value = '';
    nameForm.hidden = demo || currentEntryId === null;

    renderList(currentLeaderboard, currentPosition);

    overlay.hidden = false;
  }

  nameInput.addEventListener('input', () => {
    nameInput.value = sanitizeName(nameInput.value);
  });

  nameForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (currentEntryId === null) return;
    const name = sanitizeName(nameInput.value);
    if (!name) return;
    currentLeaderboard = currentLeaderboard.map((entry) =>
      entry.date === currentEntryId ? { ...entry, name } : entry
    );
    renderList(currentLeaderboard, currentPosition);
    callbacks.onSaveName(currentEntryId, name);
  });

  closeBtn.addEventListener('click', () => {
    hide();
    callbacks.onClose();
  });

  overlay.querySelector('.victory__backdrop').addEventListener('click', hide);

  return { show, hide };
}