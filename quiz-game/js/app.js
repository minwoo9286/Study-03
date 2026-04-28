const App = (() => {
  let state = {
    category: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: [],
    categoryScores: {}
  };

  function resetCategoryScores() {
    return {
      history:   { correct: 0, total: 0 },
      science:   { correct: 0, total: 0 },
      geography: { correct: 0, total: 0 },
      general:   { correct: 0, total: 0 }
    };
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active');
      s.classList.remove('fade-in');
    });
    const target = document.getElementById('screen-' + id);
    target.classList.add('active');
    requestAnimationFrame(() => target.classList.add('fade-in'));
  }

  function goHome() { showScreen('home'); }
  function goToCategory() { showScreen('category'); }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGame(category) {
    state.category = category;
    state.score = 0;
    state.currentIndex = 0;
    state.answers = [];
    state.categoryScores = resetCategoryScores();

    if (category === 'all') {
      state.questions = CATEGORY_ORDER.flatMap(cat =>
        shuffle(QUESTIONS[cat]).map(q => ({ ...q, category: cat }))
      );
    } else {
      state.questions = shuffle(QUESTIONS[category]).map(q => ({ ...q, category }));
    }

    showScreen('quiz');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const current = state.currentIndex + 1;

    const catLabel = document.getElementById('quiz-category-label');
    catLabel.textContent = CATEGORY_ICONS[q.category] + ' ' + CATEGORY_NAMES[q.category];
    catLabel.style.background = CATEGORY_COLORS[q.category] + '22';
    catLabel.style.color = CATEGORY_COLORS[q.category];
    catLabel.style.borderColor = CATEGORY_COLORS[q.category] + '44';

    document.getElementById('quiz-progress-text').textContent = `${current} / ${total}`;
    document.getElementById('progress-fill').style.width = `${(current / total) * 100}%`;
    document.getElementById('progress-fill').style.background = CATEGORY_COLORS[q.category];
    document.getElementById('current-score').textContent = state.score;
    document.getElementById('question-text').textContent = q.question;

    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    q.choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = `<span class="choice-num">${i + 1}</span><span class="choice-text">${choice}</span>`;
      btn.onclick = () => selectAnswer(i);
      container.appendChild(btn);
    });

    document.getElementById('feedback-container').classList.add('hidden');
  }

  function selectAnswer(selectedIndex) {
    const q = state.questions[state.currentIndex];
    const isCorrect = selectedIndex === q.answer;
    const isLast = state.currentIndex === state.questions.length - 1;

    document.querySelectorAll('.choice-btn').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('correct');
      else if (i === selectedIndex && !isCorrect) btn.classList.add('incorrect');
    });

    if (isCorrect) state.score += 10;
    state.categoryScores[q.category].correct += isCorrect ? 1 : 0;
    state.categoryScores[q.category].total += 1;
    state.answers.push({ questionId: q.id, correct: isCorrect, selected: selectedIndex });
    document.getElementById('current-score').textContent = state.score;

    const feedbackEl = document.getElementById('feedback-message');
    feedbackEl.className = 'feedback-message ' + (isCorrect ? 'correct' : 'incorrect');
    feedbackEl.innerHTML = isCorrect
      ? '<span class="feedback-icon">✓</span> 정답입니다!'
      : '<span class="feedback-icon">✗</span> 오답입니다';

    document.getElementById('explanation-text').textContent = q.explanation;

    const nextBtn = document.querySelector('#feedback-container .btn-next');
    nextBtn.textContent = isLast ? '결과 보기 →' : '다음 문제 →';

    document.getElementById('feedback-container').classList.remove('hidden');
  }

  function nextQuestion() {
    if (state.currentIndex === state.questions.length - 1) {
      showResult();
    } else {
      state.currentIndex++;
      renderQuestion();
    }
  }

  function getGrade(score, maxScore) {
    const pct = score / maxScore;
    if (pct >= 0.95) return { grade: 'S', color: '#FF6B35', label: '최우수' };
    if (pct >= 0.80) return { grade: 'A', color: '#6C63FF', label: '우수' };
    if (pct >= 0.60) return { grade: 'B', color: '#22C55E', label: '양호' };
    if (pct >= 0.40) return { grade: 'C', color: '#F59E0B', label: '보통' };
    return { grade: 'D', color: '#EF4444', label: '노력 필요' };
  }

  function showResult() {
    const maxScore = state.questions.length * 10;
    const { grade, color, label } = getGrade(state.score, maxScore);
    const correctCount = state.answers.filter(a => a.correct).length;
    const accuracy = Math.round((state.score / maxScore) * 100);

    const gradeEl = document.getElementById('result-grade');
    gradeEl.textContent = grade;
    gradeEl.style.color = color;
    gradeEl.style.borderColor = color + '44';
    gradeEl.style.background = color + '11';

    document.getElementById('result-grade-label').textContent = label;
    document.getElementById('result-score-value').textContent = state.score;
    document.getElementById('result-score-max').textContent = maxScore;
    document.getElementById('result-accuracy').textContent =
      `${correctCount}문제 정답 · 정답률 ${accuracy}%`;

    const catContainer = document.getElementById('category-scores');
    catContainer.innerHTML = '';
    const categoriesToShow = state.category === 'all' ? CATEGORY_ORDER : [state.category];
    categoriesToShow.forEach(cat => {
      const cs = state.categoryScores[cat];
      if (cs.total === 0) return;
      const pct = Math.round((cs.correct / cs.total) * 100);
      const item = document.createElement('div');
      item.className = 'category-score-item';
      item.innerHTML = `
        <div class="cat-score-header">
          <span class="cat-score-name">${CATEGORY_ICONS[cat]} ${CATEGORY_NAMES[cat]}</span>
          <span class="cat-score-val" style="color:${CATEGORY_COLORS[cat]}">${cs.correct} / ${cs.total}</span>
        </div>
        <div class="cat-progress-bar">
          <div class="cat-progress-fill" style="width:${pct}%; background:${CATEGORY_COLORS[cat]}"></div>
        </div>
      `;
      catContainer.appendChild(item);
    });

    // 랭킹 등록 버튼 초기화
    const registerBtn = document.querySelector('.ranking-register .btn-primary');
    if (registerBtn) { registerBtn.textContent = '등록'; registerBtn.disabled = false; registerBtn.style.background = ''; }
    document.getElementById('nickname-input').value = '';

    showScreen('result');
  }

  function registerRanking() {
    const nickname = document.getElementById('nickname-input').value.trim();
    if (!nickname) { showToast('닉네임을 입력해주세요!', 'error'); return; }

    const maxScore = state.questions.length * 10;
    const { grade } = getGrade(state.score, maxScore);
    const rankings = JSON.parse(localStorage.getItem('quiz_rankings') || '[]');

    rankings.push({
      nickname,
      score: state.score,
      maxScore,
      category: state.category,
      grade,
      date: new Date().toLocaleDateString('ko-KR')
    });

    localStorage.setItem('quiz_rankings', JSON.stringify(rankings));
    document.getElementById('nickname-input').value = '';

    const registerBtn = document.querySelector('.ranking-register .btn-primary');
    registerBtn.textContent = '등록 완료!';
    registerBtn.disabled = true;
    registerBtn.style.background = '#22C55E';

    showToast('랭킹에 등록되었습니다! 🎉', 'success');
  }

  function showRanking() {
    showScreen('ranking');
    document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
    renderRankingList('all');
  }

  function showRankingTab(tab, el) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    renderRankingList(tab);
  }

  function renderRankingList(tab) {
    const rankings = JSON.parse(localStorage.getItem('quiz_rankings') || '[]');
    const filtered = rankings
      .filter(r => r.category === tab)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    const list = document.getElementById('ranking-list');
    if (filtered.length === 0) {
      list.innerHTML = '<div class="ranking-empty"><div class="ranking-empty-icon">🏆</div><p>아직 기록이 없습니다.<br>첫 번째 도전자가 되어보세요!</p></div>';
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    list.innerHTML = filtered.map((r, i) => {
      const { color } = getGrade(r.score, r.maxScore);
      return `
        <div class="ranking-item ${i < 3 ? 'top-rank' : ''}">
          <div class="rank-num">${medals[i] || (i + 1)}</div>
          <div class="rank-info">
            <span class="rank-nickname">${escapeHtml(r.nickname)}</span>
            <span class="rank-date">${r.date}</span>
          </div>
          <div class="rank-score">
            <span class="rank-grade" style="color:${color};border-color:${color}44;background:${color}11">${r.grade}</span>
            <span class="rank-points">${r.score}<small>점</small></span>
          </div>
        </div>
      `;
    }).join('');
  }

  function restartGame() { startGame(state.category); }

  function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = 'toast show ' + type;
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  document.addEventListener('keydown', (e) => {
    const quizScreen = document.getElementById('screen-quiz');
    if (!quizScreen.classList.contains('active')) return;
    const feedback = document.getElementById('feedback-container');

    if (['1','2','3','4'].includes(e.key) && feedback.classList.contains('hidden')) {
      const btn = document.querySelectorAll('.choice-btn')[parseInt(e.key) - 1];
      if (btn && !btn.disabled) btn.click();
    }
    if (e.key === 'Enter' && !feedback.classList.contains('hidden')) {
      nextQuestion();
    }
  });

  return { goHome, goToCategory, startGame, nextQuestion, registerRanking, showRanking, showRankingTab, restartGame };
})();
