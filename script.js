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
