// --- INITIALIZATION ---
function init() {
    if (playerCountInput) {
        playerCountInput.value = gameState.playerCount;
        playerCountInput.addEventListener('change', (e) => {
            let num = parseInt(e.target.value);
            if (num < 1) num = 1;
            if (num > 10) num = 10;
            e.target.value = num;
            gameState.playerCount = num;

            while (gameState.scores.length < num) gameState.scores.push(0);
            while (gameState.playerNames.length < num) gameState.playerNames.push(`Player ${gameState.playerNames.length + 1}`);
            if (gameState.scores.length > num) gameState.scores = gameState.scores.slice(0, num);
            if (gameState.playerNames.length > num) gameState.playerNames = gameState.playerNames.slice(0, num);

            saveState();
            renderScoreFooter();
        });
    }

    if (roundCountInput) {
        roundCountInput.value = gameState.roundCount;
        roundCountInput.addEventListener('change', (e) => {
            let num = parseInt(e.target.value);
            if (num < 1) num = 1;
            if (num > 5) num = 5;
            e.target.value = num;
            gameState.roundCount = num;

            while (gameState.rounds.length < num) {
                let rIdx = gameState.rounds.length;
                gameState.rounds.push({
                    name: `Round ${rIdx + 1}`,
                    categories: Array(gameState.categoryCount).fill(null).map((_, cIdx) => ({
                        name: `Category ${cIdx + 1}`,
                        questions: [200, 400, 600, 800, 1000].map(val => ({
                            value: val * (rIdx + 1),
                            question: '',
                            answer: '',
                            answered: false
                        }))
                    }))
                });
            }
            if (gameState.rounds.length > num) {
                gameState.rounds = gameState.rounds.slice(0, num);
            }
            if (currentRoundIndex >= num) {
                currentRoundIndex = Math.max(0, num - 1);
            }

            saveState();
            renderEditTabs();
            renderEditForm();
        });
    }

    if (categoryCountInput) {
        categoryCountInput.value = gameState.categoryCount;
        categoryCountInput.addEventListener('change', (e) => {
            let num = parseInt(e.target.value);
            if (num < 1) num = 1;
            if (num > 8) num = 8;
            e.target.value = num;
            gameState.categoryCount = num;

            gameState.rounds.forEach(round => {
                while (round.categories.length < num) {
                    round.categories.push({
                        name: `Category ${round.categories.length + 1}`,
                        questions: [200, 400, 600, 800, 1000].map(val => ({
                            value: val,
                            question: '',
                            answer: '',
                            answered: false
                        }))
                    });
                }
                if (round.categories.length > num) {
                    round.categories = round.categories.slice(0, num);
                }
            });
            if (currentCategoryIndex >= num) {
                currentCategoryIndex = Math.max(0, num - 1);
            }

            saveState();
            renderEditTabs();
            renderEditForm();
        });
    }

    if (themeInput) {
        themeInput.value = gameState.theme;
        document.body.className = gameState.theme === 'pink' ? 'theme-pink' : '';
        themeInput.addEventListener('change', (e) => {
            gameState.theme = e.target.value;
            document.body.className = gameState.theme === 'pink' ? 'theme-pink' : '';
            saveState();
        });
    }

    renderEditTabs();
    renderEditForm();
    renderScoreFooter();
    setupEventListeners();
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    // View Toggles
    startGameBtn.addEventListener('click', () => {
        // Reset scores and answers
        gameState.scores.fill(0);
        gameState.rounds.forEach(round => {
            round.categories.forEach(cat => {
                cat.questions.forEach(q => q.answered = false);
            });
        });
        saveState();

        editView.classList.add('hidden');
        playView.classList.remove('hidden');
        currentPlayRoundIndex = 0; // Reset to round 1 when starting game
        currentPlayerIndex = 0; // Reset turn tracking
        renderBoard();
        updateScoresUI();
    });

    if (resumeGameBtn) {
        resumeGameBtn.addEventListener('click', () => {
            // Do not reset anything, just transition to play view
            editView.classList.add('hidden');
            playView.classList.remove('hidden');
            renderBoard();
            updateScoresUI();
        });
    }

    editGameBtn.addEventListener('click', () => {
        playView.classList.add('hidden');
        editView.classList.remove('hidden');
    });

    // Next-round popup button
    if (nextRoundPopupBtn) {
        nextRoundPopupBtn.addEventListener('click', () => {
            roundCompleteModal.classList.add('hidden');
            currentPlayRoundIndex++;
            renderBoard();
        });
    }

    // Winner screen play again
    if (winnerPlayAgainBtn) {
        winnerPlayAgainBtn.addEventListener('click', () => {
            winnerOverlay.classList.add('hidden');
            // Reset scores and answers
            gameState.scores.fill(0);
            gameState.rounds.forEach(round => {
                round.categories.forEach(cat => {
                    cat.questions.forEach(q => q.answered = false);
                });
            });
            currentPlayRoundIndex = 0;
            saveState();
            updateScoresUI();
            renderBoard();
        });
    }

    // Modal buttons
    closeModalBtn.addEventListener('click', closeQuestionModal);

    showAnswerBtn.addEventListener('click', () => {
        stopTimer(); // Stop the timer when answer is revealed manually
        modalAnswer.classList.remove('hidden');
        showAnswerBtn.classList.add('hidden');
        modalScoreActions.classList.remove('hidden');
        shuffleBtn.style.display = 'none';
        redoBtn.style.display = 'flex';
    });

    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', () => {
            shuffleQuestion();
            // Restart timer for the new question
            startTimer();
        });
    }

    if (redoBtn) {
        redoBtn.addEventListener('click', () => {
            if (!activeQuestion) return;
            // Shuffle to a new question
            shuffleQuestion();
            // Reset modal back to question state
            modalAnswer.classList.add('hidden');
            showAnswerBtn.classList.remove('hidden');
            modalScoreActions.classList.add('hidden');
            shuffleBtn.style.display = 'block';
            redoBtn.style.display = 'none';
            // Restart the timer for the new question
            startTimer();
        });
    }
}

// Start app
init();
