function adjustScore(playerIndex, amount) {
    gameState.scores[playerIndex] += amount;
    saveState();
    updateScoresUI();
}

// --- MODAL LOGIC ---
function openQuestion(cIdx, qIdx) {
    activeQuestion = { cIdx, qIdx };
    const round = gameState.rounds[currentPlayRoundIndex];
    const cat = round.categories[cIdx];
    const q = cat.questions[qIdx];

    modalCategory.textContent = cat.name;
    modalValue.textContent = `$${q.value}`;
    modalQuestion.textContent = q.question;
    modalAnswer.textContent = q.answer;

    // Reset modal state
    modalAnswer.classList.add('hidden');
    showAnswerBtn.classList.remove('hidden');
    modalScoreActions.classList.add('hidden');
    shuffleBtn.style.display = 'block'; // Ensure it's visible initially
    redoBtn.style.display = 'none';    // Hidden until answer is revealed

    // Render score buttons inside modal for current value
    renderModalScoreActions(q.value);

    questionModal.classList.remove('hidden');

    // Start the 60-second countdown
    startTimer();
}

function startTimer() {
    stopTimer(); // Clear any existing timer
    timerSecondsLeft = 60;
    updateTimerDisplay();

    questionTimer = setInterval(() => {
        timerSecondsLeft--;
        updateTimerDisplay();

        // Countdown beep for the last 10 seconds
        if (timerSecondsLeft <= 10 && timerSecondsLeft > 0) {
            playCountdownBeep(timerSecondsLeft);
        }

        if (timerSecondsLeft <= 0) {
            stopTimer();
            // Show "Time's Up!" but let the host manually reveal the answer
            timerDisplay.textContent = "⏰ Time's Up!";
            timerDisplay.style.color = '#f87171';
            timerDisplay.style.animation = '';
        }
    }, 1000);
}

function stopTimer() {
    if (questionTimer) {
        clearInterval(questionTimer);
        questionTimer = null;
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSecondsLeft / 60);
    const seconds = timerSecondsLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    // Color coding
    if (timerSecondsLeft <= 10) {
        timerDisplay.style.color = '#f87171'; // Red for danger
        timerDisplay.style.animation = 'pulse 0.5s ease-in-out infinite';
    } else if (timerSecondsLeft <= 20) {
        timerDisplay.style.color = '#fb923c'; // Orange for warning
        timerDisplay.style.animation = '';
    } else {
        timerDisplay.style.color = '#FFCC00'; // Default gold
        timerDisplay.style.animation = '';
    }
}

function shuffleQuestion() {
    if (!activeQuestion) return;

    const round = gameState.rounds[currentPlayRoundIndex];
    const cat = round.categories[activeQuestion.cIdx];
    const q = cat.questions[activeQuestion.qIdx];

    if (typeof predefinedCategories === 'undefined') return;

    // Find the predefined category template by name
    const templateMatch = Object.values(predefinedCategories).find(c => c.name === cat.name);

    if (!templateMatch) {
        alert("Cannot shuffle custom categories.");
        return;
    }

    // Determine level
    const levelLevels = [200, 400, 600, 800, 1000];
    const level = levelLevels[Math.min(activeQuestion.qIdx, 4)];
    const pool = templateMatch.questions[level];

    if (!pool || pool.length <= 1) {
        alert("No more questions available to shuffle for this category and value.");
        return;
    }

    // Find used questions
    const usedQuestions = new Set();
    gameState.rounds.forEach(r => {
        r.categories.forEach(c => {
            if (c.name === cat.name) {
                c.questions.forEach(cq => {
                    if (cq.question && cq !== q) usedQuestions.add(cq.question);
                });
            }
        });
    });

    const available = pool.filter(pq => !usedQuestions.has(pq.question) && pq.question !== q.question);

    if (available.length === 0) {
        alert("You've seen all questions for this category and value.");
        return;
    }

    // Swap to new random question
    const randomQ = available[Math.floor(Math.random() * available.length)];
    q.question = randomQ.question;
    q.answer = randomQ.answer;
    saveState();

    // Update modal UI
    modalQuestion.textContent = q.question;
    modalAnswer.textContent = q.answer;

    // Animate shuffle button to give feedback
    shuffleBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => { shuffleBtn.style.transform = 'rotate(0deg)'; }, 300);
}

function renderModalScoreActions(value) {
    modalScoreActions.innerHTML = `
        <div style="display: flex; gap: 1rem; justify-content: center; width: 100%;">
            <button class="btn primary" onclick="handleCorrectAnswer(${value})" style="background: #4ade80; color: #14532d; font-size: 1.5rem; padding: 1rem 3rem;">Correct</button>
            <button class="btn primary" onclick="handleIncorrectAnswer()" style="background: #f87171; color: #7f1d1d; font-size: 1.5rem; padding: 1rem 3rem;">Incorrect</button>
        </div>
    `;
}

window.handleCorrectAnswer = function (value) {
    adjustScore(currentPlayerIndex, value);
    playWinSound();
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: gameState.theme === 'pink' ? ['#FFD1DC', '#FF8BA7', '#FFF0F5', '#FFFAEC'] : ['#FFCC00', '#060CE9', '#FFFFFF', '#4ade80']
    });
    advanceTurn();
    setTimeout(closeQuestionModal, 500); // Small delay to let user see/hear
};

window.handleIncorrectAnswer = function () {
    playLoseSound();
    advanceTurn();
    setTimeout(closeQuestionModal, 500); // Small delay to let user see/hear
};

function advanceTurn() {
    currentPlayerIndex = (currentPlayerIndex + 1) % gameState.playerCount;
    updateScoresUI();
}

function closeQuestionModal() {
    stopTimer(); // Stop countdown when modal closes
    if (activeQuestion) {
        // Mark as answered
        const round = gameState.rounds[currentPlayRoundIndex];
        round.categories[activeQuestion.cIdx].questions[activeQuestion.qIdx].answered = true;
        saveState();
        renderBoard();
    }

    activeQuestion = null;
    questionModal.classList.add('hidden');

    // Check if the current round is now fully cleared
    checkRoundComplete();
}

// --- ROUND COMPLETE / WINNER LOGIC ---
function checkRoundComplete() {
    const round = gameState.rounds[currentPlayRoundIndex];
    const allAnswered = round.categories.every(cat => cat.questions.every(q => q.answered));
    if (!allAnswered) return;

    const isLastRound = currentPlayRoundIndex >= gameState.rounds.length - 1;
    if (isLastRound) {
        setTimeout(() => showWinner(), 600);
    } else {
        setTimeout(() => showRoundComplete(), 600);
    }
}

function buildLeaderboardHTML() {
    const ranked = gameState.playerNames
        .map((name, i) => ({ name: name || `Player ${i + 1}`, score: gameState.scores[i] }))
        .sort((a, b) => b.score - a.score);
    const medals = ['🥇', '🥈', '🥉'];
    return ranked.map((p, i) =>
        `<div style="display:flex;justify-content:space-between;align-items:center;
                     background:rgba(255,255,255,0.08);border-radius:8px;padding:0.6rem 1rem;margin-bottom:0.5rem;">
            <span style="font-size:1.4rem;">${medals[i] || (i + 1) + '.'}</span>
            <span style="color:white;font-size:1.1rem;font-weight:600;flex:1;margin-left:0.75rem;">${p.name}</span>
            <span style="color:#FFCC00;font-size:1.2rem;font-weight:700;">$${p.score}</span>
        </div>`
    ).join('');
}

function showRoundComplete() {
    roundCompleteTitle.textContent = `🏁 ${gameState.rounds[currentPlayRoundIndex].name} Complete!`;
    roundLeaderboard.innerHTML = buildLeaderboardHTML();
    roundCompleteModal.classList.remove('hidden');
}

function showWinner() {
    playDrumRoll(() => {
        const ranked = gameState.playerNames
            .map((name, i) => ({ name: name || `Player ${i + 1}`, score: gameState.scores[i] }))
            .sort((a, b) => b.score - a.score);
        winnerName.textContent = ranked[0].name;
        finalLeaderboard.innerHTML = buildLeaderboardHTML();
        winnerOverlay.classList.remove('hidden');
        playWinSound();
    });
}
