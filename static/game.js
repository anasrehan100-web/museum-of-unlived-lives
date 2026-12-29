(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const canvas = $('world');
  const ctx = canvas.getContext('2d');
  const keys = new Set();

  const rooms = [
    {
      id: 'soldier',
      chapter: 'CHAPTER I · WINTER OF ALMOST',
      name: 'The Army of Unanswered Calls',
      shortName: 'The Soldier',
      sub: 'The one who almost enlisted.',
      symbol: '✦',
      color: '#9c665e',
      artifact: 'The Unsubmitted Application',
      icon: '✉',
      object: 'A recruitment form with every section completed except the signature. Nearby lie The Weight of an Unprepared Body and The Photograph of a cadet whose face grows indistinct the longer it is observed.',
      story: [
        'The first room was cold. A military uniform hung behind a glass display. Beside it lay polished boots, an unopened application form, and a photograph of a young cadet whose face was familiar—not entirely, but enough.',
        '“I remember wanting it,” the officer said. “I became very good at imagining the outcome without participating in the process. I told myself I wasn’t ready. That there would be another opportunity.”',
        '“Do you know what I resent most?” he asked quietly. “Not failing. Failing would at least have given me a story.”'
      ],
      question: 'What do you do with the unfinished application?',
      choices: [
        [
          'Sign it on behalf of the version who never did.',
          '“Remember this. There is a difference between losing an opportunity and never allowing yourself to discover what it might have become.” Snow falls outside as the uniform remains beneath a new inscription: Some battles are never fought. They are simply remembered as defeats.'
        ],
        [
          'Burn it and accept that the opportunity has passed.',
          'The paper curls into warm ash. “Remember this,” the officer says. “There is a difference between losing an opportunity and never allowing yourself to discover what it might have become.”'
        ],
        [
          'Return it to the officer and ask him what he actually wanted.',
          'He looks down at the blank signature line. “I regret that you think the uniform was the answer. It was one possible answer to a question I never properly understood.”'
        ]
      ]
    },
    {
      id: 'lawyer',
      chapter: 'CHAPTER II · SPRING OF SILENCE',
      name: 'The Court of Unspoken Arguments',
      shortName: 'The Lawyer',
      sub: 'Against the person who decided silence was safer than participation.',
      symbol: '§',
      color: '#8a7659',
      artifact: 'The Unheard Argument',
      icon: '⌑',
      object: 'A speech written in perfect detail but never delivered, beside The Empty Witness Stand and The Book of Objections.',
      story: [
        'The courtroom held hundreds of books, wooden benches, dusty legal documents, and a judge’s chair facing an empty witness stand.',
        '“I could write an argument for hours,” the lawyer said. “I withdrew before anyone could reject me. An extraordinary strategy, isn’t it? If you never enter the competition, you never have to discover whether you could have won.”',
        '“I learned that confidence and competence are not the same thing. I became competent while remaining afraid.”'
      ],
      question: 'How do you answer the lawyer?',
      choices: [
        [
          'Take the lawyer’s unfinished argument and read it aloud.',
          'Your voice fills the quiet room. “Perhaps the tragedy isn’t that you were afraid,” he says. “Perhaps it is that you began organising your entire life around avoiding the things that frightened you.”'
        ],
        [
          'Leave the courtroom without saying anything.',
          'The doors close behind you. Before they shut, the lawyer’s voice follows: “Do not confuse a quiet life with a peaceful one.” Somewhere, a gavel falls. No verdict is announced.'
        ],
        [
          'Ask the lawyer whether he ever mistook fear for a lack of ability.',
          'He smiles faintly. “I spent years studying how to defend other people, yet I was never particularly good at defending myself.”'
        ]
      ]
    },
    {
      id: 'doctor',
      chapter: 'CHAPTER III · SUMMER THAT NEVER ARRIVED',
      name: 'The Anatomy of What Could Have Been',
      shortName: 'The Doctor',
      sub: 'People have a habit of measuring entire lives through isolated moments.',
      symbol: '✚',
      color: '#7b8b8b',
      artifact: 'The Strange Medical Record',
      icon: '♡',
      object: 'A ledger with two columns: What the world recorded (Examination results, Academic performance, Eligibility) and What the world never recorded (Private circumstances, Unspoken difficulties, The cost of achieving it).',
      story: [
        'The third exhibition was unusually bright, like a medical college corridor. A young doctor stood beside an examination table holding an old academic transcript.',
        '“Not technically failure. I passed. Barely,” he said. “But regret has an extraordinary ability to simplify history. It makes everything look like one examination, one mistake, one moment.”',
        '“A person is considerably more complicated than their worst academic result.”'
      ],
      question: 'What do you do with the transcript?',
      choices: [
        [
          'Keep the transcript as evidence of an abandoned ambition.',
          'The doctor nods. “Moving forward does not require you to pretend you never wanted something else.”'
        ],
        [
          'Tear it up.',
          '“And don’t spend your entire life attending the funeral of a future that never existed,” he says as the summer exhibition grows strangely cold.'
        ],
        [
          'Ask the doctor whether a different profession would have meant a different person.',
          '“I am grateful for the life I have,” he replies, “but gratitude does not mean I never wonder about the lives I didn’t choose.”'
        ]
      ]
    },
    {
      id: 'athlete',
      chapter: 'CHAPTER IV · AUTUMN OF IMPOSSIBLE VICTORIES',
      name: 'The Stadium of Almost Champions',
      shortName: 'The Athlete',
      sub: 'The photographs have no dates. The medals have no inscriptions.',
      symbol: '✧',
      color: '#a36b50',
      artifact: 'The Unwon Medal',
      icon: '🏅',
      object: 'A medal without an event, displayed beside The Starting Line photograph and The Training Diary filled with ambitious schedules.',
      story: [
        'The enormous stadium seating was completely empty. Autumn leaves covered the running track. A figure stood at the starting line holding an unwon medal.',
        '“I think people romanticise the paths they never take,” the athlete said. “They imagine the victories but forget the injuries, the sacrifices, the years of uncertainty. They remember the medal, not the training.”',
        '“Perhaps I am the most imaginary person in this building.”'
      ],
      question: 'What do you do with the medal?',
      choices: [
        [
          'Take the medal.',
          'He places it in your hand. “Perhaps some things are meant to remain part of us without becoming our entire lives.” Behind you, the scoreboard changes: PARTICIPATION: UNRECORDED.'
        ],
        [
          'Leave it behind.',
          'The medal rests on the empty track among autumn leaves. “Not every passion needs to become a career to matter.”'
        ],
        [
          'Ask the athlete whether every passion needs to become a career to matter.',
          'He laughs softly. “Liking something and being able to build a life around it are two different matters. Some ambitions are simply meant to remain part of us.”'
        ]
      ]
    },
    {
      id: 'writer',
      chapter: 'CHAPTER V · THE LANGUAGE OF ACCIDENTS',
      name: 'The Department of Accidental Beginnings',
      shortName: 'Literature',
      sub: 'Still under construction.',
      symbol: '✎',
      color: '#9a765f',
      artifact: 'The Things I Did Not Know I Was Looking For',
      icon: '▤',
      object: 'A notebook filled with fragments on poetry, linguistics, translation, digital literature, and a marked page referencing Robert Frost’s Stopping by Woods on a Snowy Evening.',
      story: [
        'Unlike the previous exhibitions, this room felt lived in. Books scattered across tables, half-written essays, and an old typewriter overlooked a university courtyard.',
        '“I came here without a particularly convincing explanation. I stayed because the questions became more interesting than the answers,” the young man said. “Perhaps a life does not always begin with a decision. Sometimes it begins with an accident that you eventually decide to make meaningful.”',
        'He tapped the Robert Frost page: “Perhaps the important part isn’t that he leaves the woods—it’s that he understands the difference between a place worth admiring and a place he can remain forever.”'
      ],
      question: 'What is your response to this accidental beginning?',
      choices: [
        [
          'Accept the accidental beginning as a legitimate beginning.',
          'The young man smiles. “Perhaps the mistake was believing that a profession would finally settle the question of identity.”'
        ],
        [
          'Continue searching for the profession that might have been.',
          '“One can become many things without becoming entirely certain of any of them,” he replies, returning to his book.'
        ],
        [
          'Ask whether choosing one path means abandoning every other version of yourself.',
          '“People misunderstand contentment. Finding something meaningful does not eliminate every other possibility. I read. I write. I continue.”'
        ]
      ]
    }
  ];

  const VOICE_INTROS = {
    curator: 'Keeper of everything that didn’t happen.',
    soldier: 'The officer from Chapter I — The Army of Unanswered Calls.',
    lawyer: 'The lawyer from Chapter II — The Court of Unspoken Arguments.',
    doctor: 'The physician from Chapter III — The Anatomy of What Could Have Been.',
    athlete: 'The athlete from Chapter IV — The Stadium of Almost Champions.',
    writer: 'The student of literature from Chapter V — The Department of Accidental Beginnings.'
  };

  const doors = [
    { id: 'soldier', x: 190, y: 255 },
    { id: 'lawyer', x: 345, y: 255 },
    { id: 'doctor', x: 500, y: 255 },
    { id: 'athlete', x: 655, y: 255 },
    { id: 'writer', x: 810, y: 255 }
  ];

  const player = { x: 500, y: 510, r: 13, speed: 3.2 };
  let near = null;
  let visited = new Set();
  let current = null;
  let lastTime = 0;
  let chatCharacter = 'curator';
  let chatHistory = [];
  let toastTimer = 0;

  const room = id => rooms.find(r => r.id === id);

  function showToast(t) {
    $('toast').textContent = t;
    $('toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('show'), 2100);
  }

  function saveVisited() {
    localStorage.setItem('museum_visited', JSON.stringify([...visited]));
    $('progress').textContent = `HALL · ${String(visited.size).padStart(2, '0')}/05 EXHIBITIONS VISITED`;
  }

  function draw() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#17263a');
    g.addColorStop(1, '#090f1c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1d2a3d';
    ctx.fillRect(0, 0, w, 420);
    ctx.fillStyle = '#263044';
    ctx.fillRect(0, 420, w, h - 420);

    ctx.strokeStyle = '#725548';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 25, w - 56, h - 50);
    ctx.strokeStyle = '#3e4a59';
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const x = 70 + i * 125;
      ctx.beginPath();
      ctx.moveTo(x, 28);
      ctx.lineTo(x, 420);
      ctx.stroke();
    }
    ctx.strokeStyle = '#9c7356';
    ctx.beginPath();
    ctx.moveTo(0, 420);
    ctx.lineTo(w, 420);
    ctx.stroke();

    for (let i = 0; i < 5; i++) {
      const x = 110 + i * 195;
      ctx.fillStyle = '#d9a36e22';
      ctx.beginPath();
      ctx.ellipse(x, 65, 70, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e4b77f';
      ctx.fillRect(x - 15, 38, 30, 5);
    }

    for (const d of doors) {
      const r = room(d.id);
      const selected = near === d.id;
      const x = d.x - 48, y = d.y - 90;
      ctx.save();
      ctx.shadowColor = selected ? '#ffd49b' : '#d58a62';
      ctx.shadowBlur = selected ? 30 : 13;
      ctx.fillStyle = '#6a4545';
      ctx.fillRect(x, y, 96, 178);
      ctx.fillStyle = r.color;
      ctx.fillRect(x + 7, y + 7, 82, 164);
      ctx.fillStyle = '#172235';
      ctx.fillRect(x + 18, y + 18, 60, 145);
      ctx.fillStyle = '#eac18b';
      ctx.beginPath();
      ctx.arc(x + 70, y + 92, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#f0d5b0';
      ctx.textAlign = 'center';
      ctx.font = '15px Georgia';
      ctx.fillText(r.shortName, x + 48, y + 202);
      ctx.font = '10px monospace';
      ctx.fillStyle = visited.has(d.id) ? '#d9b48b' : '#9c9a9a';
      ctx.fillText(visited.has(d.id) ? 'VISITED' : 'CHAPTER ' + String(doors.indexOf(d) + 1).padStart(2, '0'), x + 48, y + 220);
    }

    ctx.fillStyle = '#0c1524';
    ctx.beginPath();
    ctx.ellipse(500, 500, 170, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#a97a59';
    ctx.stroke();
    ctx.fillStyle = '#e0ad79';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('THE CENTRAL HALL', 500, 505);

    ctx.fillStyle = '#05091488';
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 13, 18, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d08d6b';
    ctx.beginPath();
    ctx.arc(player.x, player.y - 12, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#25384a';
    ctx.fillRect(player.x - 9, player.y - 4, 18, 25);
    ctx.fillStyle = '#e2b78d';
    ctx.fillRect(player.x - 11, player.y + 18, 8, 8);
    ctx.fillRect(player.x + 3, player.y + 18, 8, 8);
  }

  function updateNear() {
    let best = 1e9;
    near = null;
    for (const d of doors) {
      const dist = Math.hypot(player.x - d.x, player.y - (d.y + 80));
      if (dist < best) { best = dist; near = d.id; }
    }
    if (best > 155) near = null;
    $('interactBtn').disabled = !near;
    $('nearby').textContent = near ? `NEARBY: ${room(near).shortName.toUpperCase()} · PRESS E` : 'THE ARCHIVE IS WAITING';
    $('panelKicker').textContent = near ? 'A DOOR IS WITHIN REACH' : 'THE CENTRAL HALL';
    $('panelTitle').innerHTML = near ? `${room(near).shortName}<br><em>is waiting.</em>` : 'Five doors.<br><em>Five almost-lives.</em>';
    $('panelText').textContent = near ? room(near).sub : 'Walk towards a door, or click it, to enter an exhibition.';
  }

  function loop(t) {
    const dt = Math.min((t - lastTime) / 16.67 || 1, 2);
    lastTime = t;
    const modalOpen = !$('storyModal').classList.contains('hidden') || !$('chatModal').classList.contains('hidden') || !$('helpModal').classList.contains('hidden') || !$('archiveModal').classList.contains('hidden');
    if (!modalOpen) {
      let dx = 0, dy = 0;
      if (keys.has('a') || keys.has('arrowleft')) dx--;
      if (keys.has('d') || keys.has('arrowright')) dx++;
      if (keys.has('w') || keys.has('arrowup')) dy--;
      if (keys.has('s') || keys.has('arrowdown')) dy++;
      if (dx || dy) {
        const n = Math.hypot(dx, dy);
        player.x = Math.max(65, Math.min(935, player.x + (dx / n) * player.speed * dt));
        player.y = Math.max(120, Math.min(565, player.y + (dy / n) * player.speed * dt));
        updateNear();
      }
    }
    draw();
    requestAnimationFrame(loop);
  }

  function openExhibit(id) {
    const r = room(id);
    if (!r) return;
    current = id;
    visited.add(id);
    saveVisited();

    $('storyMeta').textContent = r.chapter;
    $('storyTitle').textContent = r.name;
    $('storySubtitle').textContent = r.sub;
    $('storyBody').innerHTML = r.story.map(p => `<p>${p}</p>`).join('');
    $('artSymbol').textContent = r.symbol;
    $('storyArt').style.background = `radial-gradient(circle at 50% 35%, ${r.color}, #243047 78%)`;
    $('artifactLabel').textContent = `EXHIBITION OBJECT · ${r.shortName.toUpperCase()}`;
    $('artifactIcon').textContent = r.icon;
    $('artifactTitle').textContent = r.artifact;
    $('artifactText').textContent = r.object;
    $('question').textContent = r.question;

    const choiceBox = $('choiceButtons');
    choiceBox.innerHTML = '';
    $('responseOutput').textContent = '';
    $('writeResponse').classList.add('hidden');

    r.choices.forEach(([label, response]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = label;
      btn.addEventListener('click', () => {
        [...choiceBox.children].forEach(el => el.classList.remove('selected-choice'));
        btn.classList.add('selected-choice');
        $('responseOutput').textContent = response;
      });
      choiceBox.appendChild(btn);
    });

    const writeBtn = document.createElement('button');
    writeBtn.type = 'button';
    writeBtn.className = 'choice-btn';
    writeBtn.textContent = 'Write one sentence on a blank page';
    writeBtn.addEventListener('click', () => {
      [...choiceBox.children].forEach(el => el.classList.remove('selected-choice'));
      writeBtn.classList.add('selected-choice');
      $('writeResponse').classList.remove('hidden');
      $('reflectionInput').focus();
    });
    choiceBox.appendChild(writeBtn);

    $('storyModal').classList.remove('hidden');
    const firstBtn = choiceBox.querySelector('button');
    if (firstBtn) firstBtn.focus();
  }

  function returnHall() {
    $('storyModal').classList.add('hidden');
    current = null;
    player.x = 500;
    player.y = 510;
    updateNear();
  }

  function syncVoiceChips(activeId) {
    document.querySelectorAll('#voiceSwitcher .voice-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.voice === activeId);
    });
  }

  function openChat(id = 'curator') {
    chatCharacter = id;
    chatHistory = [];
    syncVoiceChips(id);
    $('chatName').textContent = id === 'curator' ? 'The Curator' : (room(id)?.shortName || 'The Curator');
    $('chatIntro').textContent = VOICE_INTROS[id] || VOICE_INTROS.curator;
    $('chatMessages').innerHTML = '<div class="message assistant">The archive is listening. What would you like to ask?</div>';
    $('chatModal').classList.remove('hidden');
    $('chatInput').focus();
  }

  function addMessage(role, text) {
    const el = document.createElement('div');
    el.className = 'message ' + role;
    el.textContent = text;
    $('chatMessages').appendChild(el);
    $('chatMessages').scrollTop = $('chatMessages').scrollHeight;
    return el;
  }

  function renderArchiveList() {
    const list = $('archiveList');
    const items = JSON.parse(localStorage.getItem('museum_reflections') || '[]');
    if (!items.length) {
      list.innerHTML = '<p class="subtitle">No written reflections yet. Open any exhibition and choose “Write one sentence on a blank page.”</p>';
      return;
    }
    list.innerHTML = items.slice().reverse().map(item => {
      const dt = item.date ? new Date(item.date).toLocaleString() : '';
      const safe = String(item.text || '').replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
      return `<div class="archive-item"><div class="archive-item-meta">${item.room || 'hall'} · ${dt}</div><div>${safe}</div></div>`;
    }).join('');
  }

  async function checkAiHealth() {
    const badge = $('aiStatus');
    try {
      const res = await fetch('/api/health');
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.ollama_online) {
        badge.textContent = `OLLAMA READY · ${data.configured_model || 'LOCAL'}`;
        badge.className = 'ai-badge online';
      } else {
        badge.textContent = 'ARCHIVE MODE · FALLBACK AI';
        badge.className = 'ai-badge offline';
      }
    } catch (_) {
      badge.textContent = 'ARCHIVE MODE · OFFLINE AI';
      badge.className = 'ai-badge offline';
    }
  }

  // Event Wiring
  $('enterBtn').addEventListener('click', () => {
    $('intro').classList.add('hidden');
    $('game').classList.remove('hidden');
    updateNear();
    requestAnimationFrame(loop);
    showToast('The museum doors are open.');
  });

  $('interactBtn').addEventListener('click', () => { if (near) openExhibit(near); });
  $('curatorBtn').addEventListener('click', () => openChat('curator'));
  $('closeStory').addEventListener('click', returnHall);
  $('backHall').addEventListener('click', returnHall);

  $('speakRoomBtn').addEventListener('click', () => {
    const voiceId = current && room(current) ? current : 'curator';
    $('storyModal').classList.add('hidden');
    openChat(voiceId);
  });

  document.querySelectorAll('#voiceSwitcher .voice-chip').forEach(btn => {
    btn.addEventListener('click', () => openChat(btn.dataset.voice));
  });

  $('saveReflection').addEventListener('click', async () => {
    const v = $('reflectionInput').value.trim();
    if (!v) { $('reflectionInput').focus(); return; }
    const entry = { room: current || 'hall', text: v, date: new Date().toISOString() };
    const all = JSON.parse(localStorage.getItem('museum_reflections') || '[]');
    all.push(entry);
    localStorage.setItem('museum_reflections', JSON.stringify(all));
    try {
      await fetch('/api/reflections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
    } catch (_) {}
    $('responseOutput').textContent = 'Your sentence has been placed in the archive. It will remain here when you return.';
    $('reflectionInput').value = '';
    $('writeResponse').classList.add('hidden');
  });

  $('closeChat').addEventListener('click', () => $('chatModal').classList.add('hidden'));
  $('chatForm').addEventListener('submit', async e => {
    e.preventDefault();
    const text = $('chatInput').value.trim();
    if (!text) return;
    addMessage('user', text);
    $('chatInput').value = '';
    chatHistory.push({ role: 'user', content: text });
    const wait = addMessage('assistant', 'The archive is considering your words…');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ character: chatCharacter, history: chatHistory })
      });
      const data = await res.json();
      wait.textContent = data.reply || 'The archive is quiet.';
      chatHistory.push({ role: 'assistant', content: wait.textContent });
    } catch (_) {
      wait.textContent = 'The local archive could not be reached. Check that Flask is running.';
    }
  });

  $('archiveBtn').addEventListener('click', () => { renderArchiveList(); $('archiveModal').classList.remove('hidden'); });
  $('closeArchive').addEventListener('click', () => $('archiveModal').classList.add('hidden'));
  $('clearArchiveBtn').addEventListener('click', () => {
    localStorage.removeItem('museum_reflections');
    renderArchiveList();
    showToast('Local reflections cleared.');
  });
  $('exportArchiveBtn').addEventListener('click', () => {
    const items = JSON.parse(localStorage.getItem('museum_reflections') || '[]');
    const content = items.map((x, i) => `${i + 1}. [${x.room || 'hall'}] ${x.text} (${x.date || ''})`).join('\n');
    const blob = new Blob([content || 'No reflections recorded.'], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'museum_of_unlived_lives_reflections.txt';
    a.click();
    URL.revokeObjectURL(url);
  });

  $('helpBtn').addEventListener('click', () => $('helpModal').classList.remove('hidden'));
  $('closeHelp').addEventListener('click', () => $('helpModal').classList.add('hidden'));
  $('helpOkay').addEventListener('click', () => $('helpModal').classList.add('hidden'));

  canvas.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * canvas.width / rect.width;
    const y = (e.clientY - rect.top) * canvas.height / rect.height;
    const d = doors.find(dr => Math.abs(x - dr.x) < 65 && y > dr.y - 100 && y < dr.y + 110);
    if (d) { openExhibit(d.id); }
    else { player.x = x; player.y = Math.max(120, Math.min(565, y)); updateNear(); }
  });

  // Keyboard navigation including Arrow Up/Down + Enter inside story choices
  document.addEventListener('keydown', e => {
    const tag = e.target?.tagName?.toLowerCase();
    const k = String(e.key || '').toLowerCase();

    if (k === 'escape') {
      $('chatModal').classList.add('hidden');
      $('helpModal').classList.add('hidden');
      $('archiveModal').classList.add('hidden');
      if (!$('storyModal').classList.contains('hidden')) returnHall();
      return;
    }

    if (!$('storyModal').classList.contains('hidden')) {
      if (['input', 'textarea', 'select'].includes(tag)) return;
      const buttons = [...$('choiceButtons').querySelectorAll('button')];
      if (!buttons.length) return;
      const activeIdx = buttons.indexOf(document.activeElement);
      if (k === 'arrowdown' || k === 's') {
        e.preventDefault();
        buttons[(activeIdx + 1) % buttons.length].focus();
      } else if (k === 'arrowup' || k === 'w') {
        e.preventDefault();
        buttons[(activeIdx - 1 + buttons.length) % buttons.length].focus();
      } else if (k === 'enter' && activeIdx >= 0) {
        e.preventDefault();
        buttons[activeIdx].click();
      }
      return;
    }

    if (['input', 'textarea', 'select'].includes(tag)) return;
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      e.preventDefault();
      keys.add(k);
    }
    if ((k === 'e' || k === 'enter') && $('chatModal').classList.contains('hidden') && $('helpModal').classList.contains('hidden')) {
      if (near) openExhibit(near);
    }
  });

  document.addEventListener('keyup', e => keys.delete(String(e.key || '').toLowerCase()));
  window.addEventListener('blur', () => keys.clear());

  try { visited = new Set(JSON.parse(localStorage.getItem('museum_visited') || '[]')); } catch (_) {}
  saveVisited();
  checkAiHealth();
})();
