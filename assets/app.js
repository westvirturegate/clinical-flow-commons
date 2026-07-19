const state = { topics: [], selected: null };

const el = (id) => document.getElementById(id);
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

async function getJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

async function getText(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.text();
}

function renderList() {
  const query = el('search').value.trim().toLowerCase();
  const domain = el('domain').value;
  const items = state.topics.filter(topic => {
    const hit = `${topic.id} ${topic.title} ${topic.domain}`.toLowerCase().includes(query);
    return hit && (!domain || topic.domain === domain);
  });

  el('topic-list').innerHTML = items.map(topic => `
    <button class="topic-button ${state.selected === topic.id ? 'active' : ''}"
      data-topic-id="${escapeHtml(topic.id)}">
      <span class="topic-id">${escapeHtml(topic.id)}</span>
      <strong>${escapeHtml(topic.title)}</strong>
      <small>${escapeHtml(topic.domain)} / ${escapeHtml(topic.status)}</small>
    </button>
  `).join('');

  document.querySelectorAll('[data-topic-id]').forEach(button => {
    button.addEventListener('click', () => openTopic(button.dataset.topicId));
  });
}

async function openTopic(id) {
  const topic = state.topics.find(x => x.id === id);
  if (!topic) return;
  state.selected = id;
  renderList();
  el('status').textContent = '読み込み中…';

  try {
    const [meta, content, tasks] = await Promise.all([
      getJson(topic.paths.meta),
      getText(topic.paths.content),
      getText(topic.paths.tasks)
    ]);

    const reviewClass = meta.review.publication_allowed ? 'approved' : 'draft';
    el('topic-meta').innerHTML = `
      <div class="meta-card">
        <div>
          <span class="badge">${escapeHtml(meta.id)}</span>
          <span class="badge">${escapeHtml(meta.domain)}</span>
          <span class="badge ${reviewClass}">
            ${meta.review.publication_allowed ? '公開可' : '医学監修前'}
          </span>
        </div>
        <h2>${escapeHtml(meta.title)}</h2>
        <p><strong>臨床上の問い：</strong>${escapeHtml(meta.clinical_question)}</p>
        <p class="muted">更新日：${escapeHtml(meta.updated_at)}</p>
      </div>
    `;

    el('topic-content').innerHTML = marked.parse(content);
    el('topic-tasks').innerHTML = `
      <details>
        <summary>編集・運営担当者向けタスク</summary>
        <div class="task-body">${marked.parse(tasks)}</div>
      </details>
    `;
    el('status').textContent = '';
    history.replaceState(null, '', `#${id}`);
  } catch (error) {
    console.error(error);
    el('status').textContent = `読み込みに失敗しました: ${error.message}`;
  }
}

async function init() {
  try {
    const data = await getJson('data/topics/index.json');
    state.topics = data.topics.sort((a, b) => a.priority - b.priority);

    [...new Set(state.topics.map(x => x.domain))].sort().forEach(domain => {
      const option = document.createElement('option');
      option.value = domain;
      option.textContent = domain;
      el('domain').appendChild(option);
    });

    el('search').addEventListener('input', renderList);
    el('domain').addEventListener('change', renderList);
    renderList();

    const fromHash = location.hash.replace('#', '');
    await openTopic(state.topics.some(x => x.id === fromHash) ? fromHash : state.topics[0].id);
  } catch (error) {
    console.error(error);
    el('status').textContent = `初期化に失敗しました: ${error.message}`;
  }
}

init();
