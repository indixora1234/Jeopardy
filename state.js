const defaultGameState = {
    playerCount: 3,
    categoryCount: 6,
    roundCount: 1,
    playerNames: ['Player 1', 'Player 2', 'Player 3'],
    rounds: [{
        name: 'Round 1',
        categories: Array(6).fill(null).map((_, cIdx) => ({
            name: `Category ${cIdx + 1}`,
            questions: [200, 400, 600, 800, 1000].map(val => ({
                value: val,
                question: '',
                answer: '',
                answered: false
            }))
        }))
    }],
    scores: [0, 0, 0],
    theme: 'default'
};

// State
let gameState = JSON.parse(localStorage.getItem('jeopardyState'));
if (!gameState) {
    gameState = JSON.parse(JSON.stringify(defaultGameState));
} else {
    // Migration from old schema
    if (gameState.categories) {
        gameState.rounds = [{
            name: 'Round 1',
            categories: gameState.categories
        }];
        delete gameState.categories;
    }

    if (!gameState.playerCount) gameState.playerCount = 3;
    if (!gameState.categoryCount) gameState.categoryCount = 6;
    if (!gameState.roundCount) gameState.roundCount = 1;
    if (!gameState.playerNames) gameState.playerNames = ['Player 1', 'Player 2', 'Player 3'];
    if (!gameState.theme) gameState.theme = 'default';

    while (gameState.scores.length < gameState.playerCount) gameState.scores.push(0);
    while (gameState.playerNames.length < gameState.playerCount) gameState.playerNames.push(`Player ${gameState.playerNames.length + 1}`);

    while (gameState.rounds.length < gameState.roundCount) {
        let rIdx = gameState.rounds.length;
        gameState.rounds.push({
            name: `Round ${rIdx + 1}`,
            categories: Array(gameState.categoryCount).fill(null).map((_, cIdx) => ({
                name: `Category ${cIdx + 1}`,
                questions: [200, 400, 600, 800, 1000].map(val => ({
                    value: val * (rIdx + 1), // Optional: scale round values
                    question: '',
                    answer: '',
                    answered: false
                }))
            }))
        });
    }
    // Ensure all rounds have correct number of categories
    gameState.rounds.forEach(round => {
        while (round.categories.length < gameState.categoryCount) {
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
        if (round.categories.length > gameState.categoryCount) {
            round.categories = round.categories.slice(0, gameState.categoryCount);
        }
    });
}
let currentRoundIndex = 0; // For edit mode round tabs
let currentCategoryIndex = 0; // For edit mode category tabs
let currentPlayRoundIndex = 0; // For play mode round tracking
let activeQuestion = null; // {cIdx, qIdx} for play mode
let currentPlayerIndex = 0; // For play mode turn tracking

// DOM Elements
const editView = document.getElementById('edit-view');
const playView = document.getElementById('play-view');
const startGameBtn = document.getElementById('start-game-btn');
const resumeGameBtn = document.getElementById('resume-game-btn');
const editGameBtn = document.getElementById('edit-game-btn');

// Setup UI Elements
const roundTabsContainer = document.getElementById('round-tabs');
const categoryTabsContainer = document.getElementById('category-tabs');
const categoryEditorContainer = document.getElementById('category-editor');
const roundCountInput = document.getElementById('round-count-input');
const themeInput = document.getElementById('theme-input');

// Play UI Elements
const jeopardyBoard = document.getElementById('jeopardy-board');
const scoreContainer = document.getElementById('score-container');
const playerCountInput = document.getElementById('player-count-input');
const categoryCountInput = document.getElementById('category-count-input');
const currentRoundTitle = document.getElementById('current-round-title');

// Round-complete and winner elements
const roundCompleteModal = document.getElementById('round-complete-modal');
const roundLeaderboard = document.getElementById('round-leaderboard');
const roundCompleteTitle = document.getElementById('round-complete-title');
const nextRoundPopupBtn = document.getElementById('next-round-popup-btn');
const winnerOverlay = document.getElementById('winner-overlay');
const winnerName = document.getElementById('winner-name');
const finalLeaderboard = document.getElementById('final-leaderboard');
const winnerPlayAgainBtn = document.getElementById('winner-play-again-btn');

// Modal Elements
const questionModal = document.getElementById('question-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const showAnswerBtn = document.getElementById('show-answer-btn');
const modalCategory = document.getElementById('modal-category');
const modalValue = document.getElementById('modal-value');
const modalQuestion = document.getElementById('modal-question');
const modalAnswer = document.getElementById('modal-answer');
const modalScoreActions = document.getElementById('modal-score-actions');
const shuffleBtn = document.getElementById('shuffle-btn');
const redoBtn = document.getElementById('redo-btn');
const timerDisplay = document.getElementById('timer-display');

// --- TIMER STATE ---
let questionTimer = null;
let timerSecondsLeft = 60;

function saveState() {
    localStorage.setItem('jeopardyState', JSON.stringify(gameState));
}
