/* Shared page rendering and small interactions for the FreeStar site. */
(() => {
  const catalog = window.FREESTAR;
  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const safeLink = (url) => /^https?:\/\//i.test(url || '') ? url : '';
  const link = (name, url, className = 'resource-link') => {
    const safeUrl = safeLink(url);
    return safeUrl ? `<a class="${className}" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ↗</a>` : '';
  };
  const setText = (id, value) => { if (byId(id)) byId(id).textContent = value; };

  function renderHome() {
    setText('home-application-date', catalog.exam.applicationDate);
    setText('home-exam-date', catalog.exam.examDate);
    document.querySelectorAll('[data-count]').forEach((item) => {
      const subject = catalog.subjects[item.dataset.count];
      const topicCount = subject ? subject.topics.length : 0;
      item.textContent = `${topicCount} study areas`;
    });
  }

  function renderExamDates() {
    setText('exam-year', catalog.exam.year);
    setText('exam-note', catalog.exam.note);
    setText('application-date', catalog.exam.applicationDate);
    setText('exam-date', catalog.exam.examDate);
    const list = byId('official-links');
    if (list) list.innerHTML = catalog.exam.officialLinks.map((item) => link(item.name, item.url, 'resource-link')).filter(Boolean).join('') || '<p class="resource-empty">Add the official state websites in data.js when you have verified them.</p>';
  }

  function renderSyllabus() {
    const linkBox = byId('syllabus-link');
    if (linkBox) linkBox.innerHTML = link('view the official syllabus PDF', catalog.exam.syllabusLink) || '<p class="resource-empty">The official syllabus PDF link has not been added yet. Add it to exam.syllabusLink in data.js after confirming the correct state and year.</p>';
    const list = byId('syllabus-subjects');
    if (list) list.innerHTML = Object.entries(catalog.subjects).map(([key, subject]) => `<a class="resource-card" href="${key}.html"><span>${escapeHtml(subject.icon)} &nbsp; ${escapeHtml(subject.name)}</span><span>${subject.topics.length} study areas &nbsp; ↗</span></a>`).join('');
  }

  function renderSubject(subjectKey) {
    const subject = catalog.subjects[subjectKey];
    if (!subject) return;
    setText('subject-icon', subject.icon);
    setText('subject-name', subject.name);
    setText('subject-description', subject.description);
    const nav = byId('topic-nav');
    const content = byId('topic-content');
    if (!nav || !content) return;
    nav.innerHTML = `<strong>IN THIS SUBJECT</strong>${subject.topics.map((topic, index) => `<a href="#topic-${index + 1}">${escapeHtml(topic.name)}</a>`).join('')}`;
    content.innerHTML = subject.topics.map((topic, index) => `<section class="topic-group" id="topic-${index + 1}"><h3>${String(index + 1).padStart(2, '0')} &nbsp; ${escapeHtml(topic.name)}</h3>${topic.subtopics.map((subtopic) => {
      const resourceLinks = [link('Video', subtopic.video), link('Notes / PDF', subtopic.pdf), link('Quick revision', subtopic.revision), link('Practice test', subtopic.test)].filter(Boolean).join('');
      return `<article class="subtopic"><h4>${escapeHtml(subtopic.name)}</h4><div class="resource-links">${resourceLinks || '<span class="resource-empty">Study links coming soon.</span>'}</div></article>`;
    }).join('')}</section>`).join('');
  }

  function renderRevision() {
    const root = byId('revision-content');
    if (!root) return;
    root.innerHTML = Object.entries(catalog.revision).map(([key, resources]) => {
      const subject = catalog.subjects[key];
      const items = resources.map((item) => link(item.name, item.url, 'resource-link')).filter(Boolean).join('');
      return `<section class="revision-panel" id="${key}"><h3>${escapeHtml(subject.icon)} &nbsp; ${escapeHtml(subject.name)}</h3><div class="resource-links">${items || '<span class="resource-empty">Add quick revision sheets and formula links in data.js.</span>'}</div></section>`;
    }).join('');
  }

  function renderMockTests() {
    const root = byId('mock-test-list');
    if (!root) return;
    root.innerHTML = catalog.mockTests.map((test) => `<article class="test-card"><p class="eyebrow">FULL PAPER PRACTICE</p><h3>${escapeHtml(test.name)}</h3><p>${escapeHtml(test.description)}</p>${link(test.url ? 'Open mock test' : 'Add a test link in data.js', test.url, 'resource-link') || '<span class="resource-empty">Practice link coming soon.</span>'}</article>`).join('');
  }

  function startTimer() {
    const display = byId('timer-display');
    if (!display) return;
    let remaining = 25 * 60;
    let interval = null;
    const status = byId('timer-status');
    const paint = () => { display.textContent = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`; };
    const choose = (minutes, button) => {
      clearInterval(interval);
      interval = null;
      remaining = minutes * 60;
      paint();
      status.textContent = 'Ready when you are.';
      document.querySelectorAll('.timer-presets button').forEach((item) => item.classList.toggle('selected', item === button));
    };
    document.querySelectorAll('[data-minutes]').forEach((button) => button.addEventListener('click', () => choose(Number(button.dataset.minutes), button)));
    byId('timer-start').addEventListener('click', () => {
      if (interval) return;
      status.textContent = 'You are doing great. Keep going.';
      interval = setInterval(() => {
        remaining -= 1;
        paint();
        if (remaining <= 0) {
          clearInterval(interval);
          interval = null;
          remaining = 0;
          paint();
          status.textContent = 'Session complete. Take a short break!';
        }
      }, 1000);
    });
    byId('timer-pause').addEventListener('click', () => { clearInterval(interval); interval = null; status.textContent = 'Timer paused.'; });
    byId('timer-reset').addEventListener('click', () => choose(Number(document.querySelector('.timer-presets .selected')?.dataset.minutes || 25), document.querySelector('.timer-presets .selected')));
    paint();
  }

  const page = document.body.dataset.page;
  if (page === 'home') renderHome();
  if (page === 'dates') renderExamDates();
  if (page === 'syllabus') renderSyllabus();
  if (page === 'subject') renderSubject(document.body.dataset.subject);
  if (page === 'revision') renderRevision();
  if (page === 'mock-tests') renderMockTests();
  if (page === 'timer') startTimer();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
})();
