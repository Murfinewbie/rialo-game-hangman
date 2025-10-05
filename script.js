(function () {
  let username = "";
  let usedWords = [];
  const MAX_WRONG = 5;
  let gameStarted = false;
  let leaderboard = [];

  const words = [
    "RIALO", "SUBZERO", "BLOCKCHAIN", "PANETRA", "CAPITAL",
    "DEVELOPER", "REALWORLD", "API", "ASYNC", "EVENTDRIVEN",
    "SOLANA", "SMARTCONTRACT", "DAPP", "INTEGRATION", "TRIGGER",
    "DATA", "TOKEN", "NETWORK", "BUILDER", "WEBACCESS"
  ];

  const hints = {
    RIALO: "Blockchain for real-world data integration",
    SUBZERO: "The core team building Rialo",
    BLOCKCHAIN: "The technology that powers decentralization",
    PANETRA: "Major partner supporting Rialo’s ecosystem",
    CAPITAL: "Investment and growth foundation",
    DEVELOPER: "Builder of decentralized applications",
    REALWORLD: "Rialo connects blockchain with this",
    API: "Used by Rialo to access off-chain data",
    ASYNC: "A programming style supported by Rialo",
    EVENTDRIVEN: "Smart contracts respond to this mechanism",
    SOLANA: "A blockchain compatible with Rialo's runtime",
    SMARTCONTRACT: "Self-executing blockchain agreement",
    DAPP: "Decentralized Application built on Rialo",
    INTEGRATION: "Core feature, bridging on-chain and off-chain",
    TRIGGER: "An event that activates smart logic",
    DATA: "The most valuable resource Rialo unlocks",
    TOKEN: "Digital asset within the Rialo ecosystem",
    NETWORK: "Connected systems communicating via Rialo",
    BUILDER: "Community role shaping the ecosystem",
    WEBACCESS: "Allows direct API calls from smart contracts",
  };

  const wordEl = document.getElementById("word");
  const keyboardEl = document.getElementById("keyboard");
  const wrongCountEl = document.getElementById("wrong-count");
  const restartBtn = document.getElementById("restart");
  const hintEl = document.getElementById("hint");
  const userSection = document.getElementById("user-section");
  const usernameInput = document.getElementById("username");
  const submitBtn = document.getElementById("submit-username");
  const gameArea = document.querySelector(".game-area");

  document.body.style.display = "flex";
  document.body.style.justifyContent = "center";
  document.body.style.alignItems = "flex-start";
  document.body.style.paddingTop = "30px";
  document.body.style.fontFamily = "Arial, sans-serif";

  gameArea.style.background = "#fff";
  gameArea.style.borderRadius = "20px";
  gameArea.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
  gameArea.style.padding = "20px";
  gameArea.style.marginRight = "240px";
  gameArea.style.transition = "opacity 0.6s ease";

  const usernameDisplay = document.createElement("div");
  usernameDisplay.id = "username-display";
  Object.assign(usernameDisplay.style, {
    position: "fixed",
    bottom: "15px",
    right: "20px",
    fontSize: "14px",
    color: "#333",
    background: "rgba(255,255,255,0.9)",
    padding: "6px 10px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    display: "none",
    fontWeight: "bold",
  });
  document.body.appendChild(usernameDisplay);

  const leaderboardContainer = document.createElement("div");
  leaderboardContainer.id = "leaderboard";
  Object.assign(leaderboardContainer.style, {
    position: "fixed",
    bottom: "70px",
    right: "20px",
    width: "200px",
    maxHeight: "320px",
    overflowY: "auto",
    background: "rgba(220,220,220,0.9)",
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    display: "none",
  });
  document.body.appendChild(leaderboardContainer);

  let answer = "";
  let revealed = [];
  let wrong = 0;
  const orderParts = ["head", "armR", "armL", "legR", "legL"];

  submitBtn.addEventListener("click", handleSubmit);
  usernameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !gameStarted) {
      e.preventDefault();
      handleSubmit();
    }
  });

  function handleSubmit() {
    const name = usernameInput.value.trim();
    if (!name) {
      alert("Please enter your username first!");
      return;
    }
    username = name;
    gameStarted = true;

    userSection.style.transition = "opacity 0.4s ease";
    userSection.style.opacity = "0";

    setTimeout(() => {
      userSection.style.display = "none";
      gameArea.style.display = "block";
      gameArea.style.opacity = "1";
      pickWord();
      usernameDisplay.textContent = `Player: ${username}`;
      usernameDisplay.style.display = "block";
      leaderboardContainer.style.display = "block";
      alert(`Welcome, ${username}! Let’s start playing`);
    }, 400);
  }

  document.addEventListener("keydown", (e) => {
    if (gameStarted && e.target !== usernameInput) e.preventDefault();
  });

  function $(id) {
    return document.getElementById(id);
  }

  function pickWord() {
    answer = words[Math.floor(Math.random() * words.length)];
    revealed = Array.from(answer).map((ch) => (ch === " " ? " " : "_"));
    wrong = 0;
    updateDisplay();
    resetParts();
    renderWord();
    renderKeyboard();
    wrongCountEl.textContent = wrong;
    hintEl.textContent = "Hint: " + (hints[answer] || "");
  }

  function updateDisplay() {
    wrongCountEl.textContent = wrong;
  }

  function renderWord() {
    wordEl.innerHTML = "";
    for (let i = 0; i < revealed.length; i++) {
      const span = document.createElement("div");
      span.className = "letter-slot";
      span.textContent = revealed[i] === "_" ? "" : revealed[i];
      wordEl.appendChild(span);
    }
  }

  function renderKeyboard() {
    keyboardEl.innerHTML = "";
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let ch of letters) {
      const btn = document.createElement("button");
      btn.className = "key";
      btn.textContent = ch;
      btn.dataset.letter = ch;
      btn.addEventListener("click", () => handleGuess(ch, btn));
      keyboardEl.appendChild(btn);
    }
  }

  function handleGuess(letter, buttonEl) {
    if (!username) {
      alert("Please submit your username before playing!");
      return;
    }

    if (buttonEl) {
      buttonEl.classList.add("disabled");
      buttonEl.disabled = true;
    }

    if (answer.includes(letter)) {
      for (let i = 0; i < answer.length; i++) {
        if (answer[i] === letter) revealed[i] = letter;
      }
      renderWord();
      checkWin();
    } else {
      wrong++;
      updateDisplay();
      showPart(wrong);
      if (wrong >= MAX_WRONG) endGame(false);
    }
  }

  function showPart(wrongCount) {
    const idx = wrongCount - 1;
    if (idx < 0 || idx >= orderParts.length) return;
    const el = $(orderParts[idx]);
    if (el) el.style.opacity = 1;
    const torso = $("torso");
    if (torso) torso.style.opacity = Math.min(1, wrongCount / 1.5);
  }

  function resetParts() {
    const parts = ["head", "torso", "armR", "armL", "legR", "legL"];
    parts.forEach((p) => {
      const el = $(p);
      if (el) el.style.opacity = 0;
    });
  }

  function endGame(won) {
  const keys = Array.from(keyboardEl.querySelectorAll("button"));
  keys.forEach((k) => {
    k.disabled = true;
    k.classList.add("disabled");
  });

  let score = 0;
  if (won) score = 1000 * (MAX_WRONG - wrong);

  const msg = document.createElement("div");
  msg.className = "message " + (won ? "win" : "lose");
  msg.textContent = won
    ? `You win, ${username}! Word: ${answer} — Score: ${score}`
    : `Game over, ${username}. The word was: ${answer}`;

  hintEl.innerHTML = "";
  hintEl.appendChild(msg);
  revealed = Array.from(answer);
  renderWord();

  updateLeaderboard(username, score);

  if (won) {
    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Next";
    nextBtn.className = "btn";
    nextBtn.style.marginTop = "10px";
    nextBtn.onclick = () => {
      loadNextWord();
    };
    hintEl.appendChild(document.createElement("br"));
    hintEl.appendChild(nextBtn);
  }
}

function loadNextWord() {
  if (usedWords.length === words.length) {
    hintEl.textContent = "All words completed! You’ve finished the game!";
    return;
  }

  let newWord;
  do {
    newWord = words[Math.floor(Math.random() * words.length)];
  } while (usedWords.includes(newWord));

  usedWords.push(newWord);
  answer = newWord;
  revealed = Array.from(answer).map((ch) => (ch === " " ? " " : "_"));
  wrong = 0;

  document.getElementById("wrong-count").textContent = wrong;
  document.querySelectorAll(".part").forEach((p) => (p.style.opacity = 0));

  renderWord();
  renderKeyboard();
  hintEl.textContent = "Clue: " + (hints[answer] || "");
}

  function checkWin() {
    if (revealed.join("") === answer) endGame(true);
  }

  restartBtn.addEventListener("click", () => {
    username = "";
    gameStarted = false;
    usernameInput.value = "";

    gameArea.style.display = "none";
    userSection.style.display = "block";
    userSection.style.opacity = "1";
    usernameDisplay.style.display = "none";

    wordEl.innerHTML = "";
    keyboardEl.innerHTML = "";
    hintEl.innerHTML = "";
    wrongCountEl.textContent = "0";
    resetParts();

    alert("Game restarted! Please enter your username again!");
  });

  function updateLeaderboard(name, score) {
    if (score <= 0) return;

    const existing = leaderboard.find((p) => p.name === name);
    if (existing) {
      existing.score += score;
    } else {
      leaderboard.push({ name, score });
    }

    leaderboard.sort((a, b) => b.score - a.score);
    if (leaderboard.length > 10) leaderboard = leaderboard.slice(0, 10);
    renderLeaderboard();
  }

  function renderLeaderboard() {
    leaderboardContainer.innerHTML =
      "<h4 style='margin:0 0 5px 0; text-align:center;'>🏆 Leaderboard</h4>";
    const list = document.createElement("ol");
    list.style.paddingLeft = "20px";
    leaderboard.forEach((p) => {
      const li = document.createElement("li");
      li.textContent = `${p.name} — ${p.score}`;
      list.appendChild(li);
    });
    leaderboardContainer.appendChild(list);
  }
})();
