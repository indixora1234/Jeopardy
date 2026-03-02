// --- EDIT MODE LOGIC ---
function renderEditTabs() {
    // Round Tabs
    roundTabsContainer.innerHTML = '';
    if (gameState.rounds.length > 1) {
        roundTabsContainer.style.display = 'flex';
        gameState.rounds.forEach((round, idx) => {
            const btn = document.createElement('button');
            btn.className = `tab-btn ${idx === currentRoundIndex ? 'active' : ''}`;
            btn.textContent = round.name;
            btn.onclick = () => {
                currentRoundIndex = idx;
                renderEditTabs();
                renderEditForm();
            };
            roundTabsContainer.appendChild(btn);
        });
    } else {
        roundTabsContainer.style.display = 'none';
        currentRoundIndex = 0;
    }

    // Category Tabs
    categoryTabsContainer.innerHTML = '';
    const currentRound = gameState.rounds[currentRoundIndex];
    currentRound.categories.forEach((cat, idx) => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${idx === currentCategoryIndex ? 'active' : ''}`;
        btn.textContent = cat.name || `Category ${idx + 1}`;
        btn.onclick = () => {
            currentCategoryIndex = idx;
            renderEditTabs();
            renderEditForm();
        };
        categoryTabsContainer.appendChild(btn);
    });
}

function renderEditForm() {
    const round = gameState.rounds[currentRoundIndex];
    const category = round.categories[currentCategoryIndex];

    let html = '';
    if (gameState.rounds.length > 1) {
        html += `
        <div class="editor-group mb-4">
            <label>Round Title</label>
            <input type="text" id="round-name-input" value="${round.name}" placeholder="e.g. Double Jeopardy">
        </div>`;
    }

    html += `
        <div class="editor-group mb-4" style="display: flex; gap: 1rem; align-items: flex-end; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px;">
                <label>Category Template</label>
                <select id="cat-template-select" style="width: 100%; padding: 0.75rem; background:rgba(0,0,0,0.2); border:1px solid var(--glass-border); color:white; border-radius:6px; font-family:var(--font-body);">
                    <option value="" disabled selected>-- Pick a template --</option>
                    <option value="custom">✏️ Make my own (Clear form)</option>
                    <option value="general_knowledge">General Knowledge</option>
                    <option value="indonesia">Indonesia</option>
                    <option value="astronomy">Astronomy</option>
                    <option value="geography">Geography</option>
                    <option value="biology">Biology</option>
                    <option value="physics">Physics</option>
                    <option value="chemistry">Chemistry</option>
                    <option value="movies">Movies</option>
                    <option value="celebrities">Celebrities</option>
                    <option value="music">Music</option>
                    <option value="brands">Common Brands</option>
                    <option value="broadway">Broadway</option>
                    <option value="shows">Shows & TV</option>
                    <option value="disney">Disney</option>
                    <option value="animals">Animals</option>
                    <option value="pop_culture">Pop Culture</option>
                    <option value="math">Math</option>
                    <option value="technology">Technology</option>
                    <option value="food">Food</option>
                    <option value="world_history">World History</option>
                    <option value="alcohol">Alcohol</option>
                    <option value="cutlery">Cutlery</option>
                </select>
            </div>
            <div style="flex: 2; min-width: 250px;">
                <label>Category Title</label>
                <input type="text" id="cat-name-input" value="${category.name}" placeholder="e.g. Science">
            </div>
        </div>
        <div class="questions-list" style="display:flex; flex-direction:column; gap: 1rem; margin-top: 1rem;">
    `;

    category.questions.forEach((q, qIdx) => {
        html += `
            <div class="question-form-item">
                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <h4 style="margin:0; color:var(--gold);">Value: $</h4>
                    <input type="number" data-qidx="${qIdx}" class="v-input" value="${q.value}" style="width: 80px; padding: 0.5rem; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); color: white; border-radius: 4px; font-family: var(--font-body); font-weight:bold;">
                </div>
                <div class="editor-group mb-2">
                    <label>Question</label>
                    <textarea data-qidx="${qIdx}" class="q-input" placeholder="Enter question...">${q.question}</textarea>
                </div>
                <div class="editor-group">
                    <label>Answer</label>
                    <input type="text" data-qidx="${qIdx}" class="a-input" value="${q.answer}" placeholder="Enter answer...">
                </div>
            </div>
        `;
    });

    html += `</div>`;
    categoryEditorContainer.innerHTML = html;

    const catTemplateSelect = document.getElementById('cat-template-select');
    if (catTemplateSelect) {
        catTemplateSelect.addEventListener('change', (e) => {
            const templateKey = e.target.value;
            if (!templateKey) return; // ignore the blank placeholder

            if (templateKey !== 'custom' && typeof predefinedCategories !== 'undefined' && predefinedCategories[templateKey]) {
                const template = predefinedCategories[templateKey];
                category.name = template.name;

                // Track already used questions across all rounds for this category
                const usedQuestions = new Set();
                gameState.rounds.forEach(r => {
                    r.categories.forEach(c => {
                        if (c.name === template.name) {
                            c.questions.forEach(q => {
                                if (q.question) usedQuestions.add(q.question);
                            });
                        }
                    });
                });

                category.questions.forEach((q, idx) => {
                    const levelLevels = [200, 400, 600, 800, 1000];
                    const level = levelLevels[Math.min(idx, 4)];
                    const pool = template.questions[level];

                    if (pool && pool.length > 0) {
                        const available = pool.filter(pq => !usedQuestions.has(pq.question));
                        const chosenPool = available.length > 0 ? available : pool;
                        const randomQ = chosenPool[Math.floor(Math.random() * chosenPool.length)];
                        q.question = randomQ.question;
                        q.answer = randomQ.answer;
                        usedQuestions.add(randomQ.question);
                    }
                });

                saveState();
                renderEditForm(); // resets dropdown to placeholder inside
                categoryTabsContainer.children[currentCategoryIndex].textContent = template.name;
            } else if (templateKey === 'custom') {
                // Clear form
                category.name = '';
                category.questions.forEach(q => {
                    q.question = '';
                    q.answer = '';
                });
                saveState();
                renderEditForm();
                categoryTabsContainer.children[currentCategoryIndex].textContent = `Category ${currentCategoryIndex + 1}`;
            }
            // Always reset to placeholder so re-selecting same option fires change
            catTemplateSelect.value = '';
        });
    }

    const roundNameInput = document.getElementById('round-name-input');
    if (roundNameInput) {
        roundNameInput.addEventListener('input', (e) => {
            round.name = e.target.value;
            saveState();
            roundTabsContainer.children[currentRoundIndex].textContent = e.target.value || `Round ${currentRoundIndex + 1}`;
        });
    }

    const catNameInput = document.getElementById('cat-name-input');
    catNameInput.addEventListener('input', (e) => {
        category.name = e.target.value;
        saveState();
        // Update tab text directly for perf
        categoryTabsContainer.children[currentCategoryIndex].textContent = e.target.value || `Category ${currentCategoryIndex + 1}`;
    });

    const qInputs = categoryEditorContainer.querySelectorAll('.q-input');
    qInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            category.questions[e.target.dataset.qidx].question = e.target.value;
            saveState();
        });
    });

    const vInputs = categoryEditorContainer.querySelectorAll('.v-input');
    vInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            category.questions[e.target.dataset.qidx].value = parseInt(e.target.value) || 0;
            saveState();
        });
    });

    const aInputs = categoryEditorContainer.querySelectorAll('.a-input');
    aInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            category.questions[e.target.dataset.qidx].answer = e.target.value;
            saveState();
        });
    });
}

// --- PLAY MODE LOGIC ---
function updatePlayRoundUI() {
    const round = gameState.rounds[currentPlayRoundIndex];
    if (currentRoundTitle) {
        currentRoundTitle.textContent = round.name;
    }
}

function renderBoard() {
    updatePlayRoundUI();
    const round = gameState.rounds[currentPlayRoundIndex];
    jeopardyBoard.innerHTML = '';
    jeopardyBoard.style.setProperty('--board-cols', gameState.categoryCount);

    // Top Row: Category Headers
    round.categories.forEach(cat => {
        const cell = document.createElement('div');
        cell.className = 'board-cell category-cell glass';
        cell.textContent = cat.name;
        jeopardyBoard.appendChild(cell);
    });

    // Grid: Questions (5 rows, X cols)
    for (let rowIdx = 0; rowIdx < 5; rowIdx++) {
        for (let colIdx = 0; colIdx < gameState.categoryCount; colIdx++) {
            const cat = round.categories[colIdx];
            const q = cat.questions[rowIdx];

            const cell = document.createElement('div');
            cell.className = `board-cell value-cell glass ${q.answered ? 'answered' : ''}`;
            cell.textContent = `$${q.value}`;

            if (!q.answered) {
                cell.onclick = () => openQuestion(colIdx, rowIdx);
            }

            jeopardyBoard.appendChild(cell);
        }
    }
}

function renderScoreFooter() {
    scoreContainer.innerHTML = '';
    scoreContainer.style.gridTemplateColumns = `repeat(${gameState.playerCount}, 1fr)`;

    for (let i = 0; i < gameState.playerCount; i++) {
        scoreContainer.innerHTML += `
            <div class="player-score" data-index="${i}">
                <input type="text" class="player-name player-name-input" data-index="${i}" placeholder="Player ${i + 1}" value="${gameState.playerNames[i]}">
                <div class="score" id="score-p${i}">$${gameState.scores[i]}</div>
                <div class="score-controls" style="margin-top: 0.5rem;">
                    <button class="btn-score sub" data-player="${i}">-</button>
                    <button class="btn-score add" data-player="${i}">+</button>
                </div>
            </div>
        `;
    }

    // Attach listeners
    document.querySelectorAll('.player-name-input').forEach(input => {
        input.addEventListener('input', (e) => {
            const idx = parseInt(e.target.dataset.index);
            gameState.playerNames[idx] = e.target.value;
            saveState();
        });
    });

    document.querySelectorAll('.score-container .btn-score').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const playerIndex = parseInt(e.target.dataset.player);
            const amount = 200; // Base manual increment
            if (e.target.classList.contains('add')) {
                adjustScore(playerIndex, amount);
            } else {
                adjustScore(playerIndex, -amount);
            }
        });
    });
}

function updateScoresUI() {
    for (let i = 0; i < gameState.playerCount; i++) {
        const scoreEl = document.getElementById(`score-p${i}`);
        if (scoreEl) {
            scoreEl.textContent = `$${gameState.scores[i]}`;
        }
    }

    // Highlight active player
    document.querySelectorAll('.player-score').forEach((el, index) => {
        if (index === currentPlayerIndex && !playView.classList.contains('hidden')) {
            el.classList.add('active-player');
        } else {
            el.classList.remove('active-player');
        }
    });
}
