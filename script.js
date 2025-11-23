// Настройки
const GRID_SIZE = 4;

// Состояние
let board = [];
let score = 0;
let history = [];
let gameOver = false;
let leaderboard = [];
let rememberedPlayerName = "";

// DOM 
let gameContainer;
let scoreValue;
let gameOverModal;
let leaderboardModal;
let mobileControls;
let playerNameInput;
let saveScoreBtn;
let showLeaderboardBtn;
let rememberMeCheckbox;

// Инициализация
window.onload = () => {
    createLayout();
    setupEvents();
    loadLeaderboard();
    loadPlayerName();
    setTimeout(loadGame, 0);
};

// Функции

function create(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
}

// Разметка
function buildLayout() {
    const app = document.getElementById("app");
    const container = create("div", "app-container");
    const header = create("header", "app-header");
    const title = create("h1", "app-title", "2048");
    const scoreBox = create("div", "score-box");

    scoreBox.textContent = "Очки: ";
    scoreValue = create("span", "");
    scoreValue.id = "score-value";
    scoreValue.textContent = "0";
    scoreBox.appendChild(scoreValue);

    header.appendChild(title);
    header.appendChild(scoreBox);

    gameContainer = create("div", "game-container");
    gameContainer.id = "game-container";

    const btnNew = create("button", "btn");
    btnNew.id = "btn-new-game";
    btnNew.textContent = "Новая игра";

    const btnUndo = create("button", "btn");
    btnUndo.id = "btn-undo";
    btnUndo.textContent = "Отменить ход";

    showLeaderboardBtn = create("button", "btn");
    showLeaderboardBtn.id = "btn-show-leaderboard";
    showLeaderboardBtn.textContent = "Таблица лидеров";

    const mobile = create("div", "mobile-controls");
    mobile.id = "mobile-controls";

    const btnUp = create("button", "mobile-btn", "↑");
    btnUp.id = "btn-up";

    const btnDown = create("button", "mobile-btn", "↓");
    btnDown.id = "btn-down";

    const btnLeft = create("button", "mobile-btn", "←");
    btnLeft.id = "btn-left";

    const btnRight = create("button", "mobile-btn", "→");
    btnRight.id = "btn-right";

    mobile.append(btnUp, btnLeft, btnDown, btnRight);

    gameOverModal = create("div", "modal hidden");
    gameOverModal.id = "game-over-modal";

    const modalOverContent = create("div", "modal-content");
    modalOverContent.appendChild(create("h2", "", "Игра окончена!"));
    
    const gameOverMessage = create("p", "", `Ваш счёт: ${score}`);
    gameOverMessage.id = "game-over-message";
    modalOverContent.appendChild(gameOverMessage);

    playerNameInput = create("input", "");
    playerNameInput.id = "player-name-input";
    playerNameInput.type = "text";
    playerNameInput.placeholder = "Введите ваше имя";
    modalOverContent.appendChild(playerNameInput);

    const rememberMeContainer = create("div", "remember-me-container");
    rememberMeCheckbox = create("input", "");
    rememberMeCheckbox.id = "remember-me";
    rememberMeCheckbox.type = "checkbox";
    const rememberMeLabel = create("label", "", "Запомнить меня");
    rememberMeLabel.setAttribute("for", "remember-me");
    rememberMeContainer.append(rememberMeCheckbox, rememberMeLabel);
    modalOverContent.appendChild(rememberMeContainer);

    saveScoreBtn = create("button", "btn", "Сохранить результат");
    saveScoreBtn.id = "save-score-btn";
    modalOverContent.appendChild(saveScoreBtn);

    const closeOver = create("button", "btn", "Начать заново");
    closeOver.id = "close-game-over";
    modalOverContent.appendChild(closeOver);

    gameOverModal.appendChild(modalOverContent);

    leaderboardModal = create("div", "modal hidden");
    leaderboardModal.id = "leaderboard-modal";

    const modalLbContent = create("div", "modal-content");
    modalLbContent.appendChild(create("h2", "", "Лучшие результаты"));

    const leaderboardTable = create("table", "leaderboard-table");
    leaderboardTable.id = "leaderboard-table";
    
    const tableHeader = create("thead");
    const headerRow = create("tr");
    headerRow.appendChild(create("th", "", "Имя"));
    headerRow.appendChild(create("th", "", "Счёт"));
    headerRow.appendChild(create("th", "", "Дата"));
    tableHeader.appendChild(headerRow);
    leaderboardTable.appendChild(tableHeader);
    
    const tableBody = create("tbody");
    tableBody.id = "leaderboard-body";
    leaderboardTable.appendChild(tableBody);
    
    modalLbContent.appendChild(leaderboardTable);

    const closeLb = create("button", "btn", "Закрыть");
    closeLb.id = "close-leaderboard";
    modalLbContent.appendChild(closeLb);

    leaderboardModal.appendChild(modalLbContent);

    container.append(
        header,
        gameContainer,
        btnNew,
        btnUndo,
        showLeaderboardBtn,
        mobile
    );

    app.append(
        container,
        gameOverModal,
        leaderboardModal
    );
}

buildLayout();

// Функции создания layout
function createLayout() {
    gameContainer = document.getElementById("game-container");
    scoreValue = document.getElementById("score-value");
    gameOverModal = document.getElementById("game-over-modal");
    leaderboardModal = document.getElementById("leaderboard-modal");
    mobileControls = document.getElementById("mobile-controls");

    createBoard();
    updateScore(0);
}

function createBoard() {
    board = [];
    gameContainer.innerHTML = "";

    for (let i = 0; i < GRID_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < GRID_SIZE; j++) {
            board[i][j] = 0;

            let tile = document.createElement("div");
            tile.classList.add("tile");
            tile.setAttribute("id", `tile-${i}-${j}`);
            gameContainer.appendChild(tile);
        }
    }
}

// Функция обновления доски
function updateBoard(animate = true) {
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            const tile = document.getElementById(`tile-${i}-${j}`);
            const value = board[i][j];
            const oldValue = tile.textContent ? parseInt(tile.textContent) : 0;

            tile.className = "tile";

            if (value !== 0) {
                tile.classList.add(`tile-${value}`);
                tile.textContent = value;
                
                if (animate && oldValue === 0) {
                    tile.classList.add("tile-new");
                }
                
                if (animate && oldValue !== 0 && oldValue !== value) {
                    tile.classList.add("tile-merged");
                }
            } else {
                tile.textContent = "";
            }
        }
    }
}

// Функция подсчета очков
function updateScore(newScore) {
    score = newScore;
    scoreValue.textContent = score;
}

// Создание новой плитки
function spawnTile() {
    let empty = [];

    for (let i = 0; i < GRID_SIZE; i++)
        for (let j = 0; j < GRID_SIZE; j++)
            if (board[i][j] === 0) empty.push({ i, j });

    if (empty.length === 0) return;

    let { i, j } = empty[Math.floor(Math.random() * empty.length)];
    board[i][j] = Math.random() < 0.9 ? 2 : 4;

    updateBoard();
}

// Логика игры
function move(direction) {
    if (gameOver) return;

    saveState();
    let moved = false;
    let newBoard = JSON.parse(JSON.stringify(board));

    const rotateBoard = () => {
        board = board[0].map((_, i) => board.map(row => row[i]));
    };

    const reverseRows = () => {
        board = board.map(row => row.reverse());
    };

    const processRow = (row) => {
        row = row.filter(v => v !== 0);
        for (let i = 0; i < row.length - 1; i++) {
            if (row[i] === row[i + 1]) {
                row[i] *= 2;
                updateScore(score + row[i]);
                row.splice(i + 1, 1);
            }
        }
        while (row.length < GRID_SIZE) row.push(0);
        return row;
    };

    if (direction === "left") {
        board = board.map(processRow);
        moved = true;
    }
    if (direction === "right") {
        reverseRows();
        board = board.map(processRow);
        reverseRows();
        moved = true;
    }
    if (direction === "up") {
        rotateBoard();
        board = board.map(processRow);
        rotateBoard();
        rotateBoard();
        rotateBoard();
        moved = true;
    }
    if (direction === "down") {
        rotateBoard();
        reverseRows();
        board = board.map(processRow);
        reverseRows();
        rotateBoard();
        rotateBoard();
        rotateBoard();
        moved = true;
    }

    let boardChanged = false;
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            if (newBoard[i][j] !== board[i][j]) {
                boardChanged = true;
                break;
            }
        }
        if (boardChanged) break;
    }

    if (moved && boardChanged) {
        spawnTile();
        saveGame();
        checkGameOver();
    } else {
        history.pop(); 
    }

    updateBoard();
}

// Завершение игры
function checkGameOver() {
    for (let r = 0; r < GRID_SIZE; r++)
        for (let c = 0; c < GRID_SIZE; c++)
            if (board[r][c] === 0) return;

    for (let r = 0; r < GRID_SIZE; r++)
        for (let c = 0; c < GRID_SIZE - 1; c++)
            if (board[r][c] === board[r][c + 1]) return;

    for (let r = 0; r < GRID_SIZE - 1; r++)
        for (let c = 0; c < GRID_SIZE; c++)
            if (board[r][c] === board[r + 1][c]) return;

    gameOver = true;
    showGameOverModal();
}

// Результаты
function showGameOverModal() {
    document.getElementById("game-over-message").textContent = `Ваш счёт: ${score}`;
    
    if (rememberedPlayerName) {
        playerNameInput.value = rememberedPlayerName;
        rememberMeCheckbox.checked = true;
    } else {
        playerNameInput.value = "";
        rememberMeCheckbox.checked = false;
    }
    
    playerNameInput.style.display = "block";
    rememberMeCheckbox.parentElement.style.display = "flex";
    saveScoreBtn.style.display = "inline-block";
    
    const successMessage = document.getElementById("success-message");
    if (successMessage) {
        successMessage.remove();
    }

    gameOverModal.style.display = "flex";
    gameOverModal.classList.remove("hidden");
    mobileControls.classList.add("hidden");
}

function hideGameOverModal() {
    gameOverModal.style.display = "none";
    gameOverModal.classList.add("hidden");
    mobileControls.classList.remove("hidden");
}

function showLeaderboard() {
    updateLeaderboardDisplay();
    leaderboardModal.style.display = "flex";
    leaderboardModal.classList.remove("hidden");
    mobileControls.classList.add("hidden");
}

function hideLeaderboard() {
    leaderboardModal.style.display = "none";
    leaderboardModal.classList.add("hidden");
    mobileControls.classList.remove("hidden");
}

// Доска лидеров
function loadLeaderboard() {
    const savedLeaderboard = localStorage.getItem("2048_leaderboard");
    if (savedLeaderboard) {
        leaderboard = JSON.parse(savedLeaderboard);
    }
}

function saveLeaderboard() {
    localStorage.setItem("2048_leaderboard", JSON.stringify(leaderboard));
}

function updateLeaderboardDisplay() {
    const leaderboardBody = document.getElementById("leaderboard-body");
    leaderboardBody.innerHTML = "";
    
    const sortedLeaderboard = [...leaderboard].sort((a, b) => b.score - a.score);
    const topTen = sortedLeaderboard.slice(0, 10);
    
    topTen.forEach((entry, index) => {
        const row = create("tr");
        row.appendChild(create("td", "", entry.name));
        row.appendChild(create("td", "", entry.score));
        row.appendChild(create("td", "", new Date(entry.date).toLocaleDateString()));
        leaderboardBody.appendChild(row);
    });
}

// Сохранение результата для доски лидеров
function saveScoreToLeaderboard(name) {
    const entry = {
        name: name,
        score: score,
        date: new Date().toISOString()
    };
    
    leaderboard.push(entry);
    saveLeaderboard();
    
    if (rememberMeCheckbox.checked) {
        savePlayerName(name);
    } else {
        localStorage.removeItem("2048_playerName");
        rememberedPlayerName = "";
    }
    
    playerNameInput.style.display = "none";
    rememberMeCheckbox.parentElement.style.display = "none";
    saveScoreBtn.style.display = "none";
    
    const successMessage = create("p", "", "Ваш рекорд сохранен!");
    successMessage.id = "success-message";
    document.querySelector("#game-over-modal .modal-content").insertBefore(
        successMessage, 
        document.getElementById("close-game-over")
    );
}

function savePlayerName(name) {
    localStorage.setItem("2048_playerName", name);
    rememberedPlayerName = name;
}

function loadPlayerName() {
    rememberedPlayerName = localStorage.getItem("2048_playerName") || "";
}

// Сохранение текущего счета
function saveState() {
    history.push({
        board: JSON.parse(JSON.stringify(board)),
        score: score
    });
    if (history.length > 20) history.shift();
}

function undo() {
    if (history.length === 0 || gameOver) return;
    
    const lastState = history.pop();
    board = lastState.board;
    updateScore(lastState.score); // Восстанавливаем счёт
    
    updateBoard(false);
}

// Сохранение состояния
function saveGame() {
    localStorage.setItem("2048_board", JSON.stringify(board));
    localStorage.setItem("2048_score", score);
    localStorage.setItem("2048_history", JSON.stringify(history));
    localStorage.setItem("2048_gameOver", gameOver ? "true" : "false");
}

function loadGame() {
    let savedBoard = JSON.parse(localStorage.getItem("2048_board"));
    let savedScore = Number(localStorage.getItem("2048_score"));
    let savedHistory = JSON.parse(localStorage.getItem("2048_history"));
    let savedGameOver = localStorage.getItem("2048_gameOver") === "true";

    if (!savedBoard || savedBoard.length !== GRID_SIZE) {
        startNewGame();
        return;
    }

    board = savedBoard;
    score = savedScore || 0;
    history = savedHistory || [];
    gameOver = savedGameOver;

    updateBoard(false);
    updateScore(score);

    if (gameOver) showGameOverModal();
    else {
        hideGameOverModal();
        hideLeaderboard();
    }
}

// Новая игра
function startNewGame() {
    board = board.map(r => r.map(() => 0));
    score = 0;
    history = [];
    gameOver = false;

    hideGameOverModal();
    hideLeaderboard();

    createBoard();
    updateScore(0);

    const tileCount = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < tileCount; i++) {
        spawnTile();
    }
    
    saveGame();
}

// Обработчики событий
function setupEvents() {
    document.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowUp": 
                e.preventDefault();
                move("up"); 
                break;
            case "ArrowDown": 
                e.preventDefault();
                move("down"); 
                break;
            case "ArrowLeft": 
                e.preventDefault();
                move("left"); 
                break;
            case "ArrowRight": 
                e.preventDefault();
                move("right"); 
                break;
        }
    });

    document.getElementById("btn-up").onclick = () => move("up");
    document.getElementById("btn-down").onclick = () => move("down");
    document.getElementById("btn-left").onclick = () => move("left");
    document.getElementById("btn-right").onclick = () => move("right");

    let startX, startY;

    gameContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    gameContainer.addEventListener('touchend', (e) => {
        if (!startX || !startY) return;

        let endX = e.changedTouches[0].clientX;
        let endY = e.changedTouches[0].clientY;

        let diffX = startX - endX;
        let diffY = startY - endY;

        if (Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX > 0) {
                // Свайп влево
                move("left");
            } else {
                // Свайп вправо
                move("right");
            }
        } else {
            if (diffY > 0) {
                // Свайп вверх
                move("up");
            } else {
                // Свайп вниз
                move("down");
            }
        }

        startX = null;
        startY = null;
    }, { passive: true }); 

    document.getElementById("close-leaderboard").onclick = hideLeaderboard;
    document.getElementById("close-game-over").onclick = () => {
        hideGameOverModal();
        startNewGame();
    };

    document.getElementById("btn-new-game").onclick = startNewGame;
    document.getElementById("btn-undo").onclick = undo;
    
    showLeaderboardBtn.onclick = showLeaderboard;
    
    saveScoreBtn.onclick = () => {
        const playerName = playerNameInput.value.trim();
        if (playerName) {
            saveScoreToLeaderboard(playerName);
        } else {
            playerNameInput.style.borderColor = "red";
            playerNameInput.placeholder = "Пожалуйста, введите имя";
        }
    };
    
    playerNameInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            saveScoreBtn.click();
        }
    });
}
