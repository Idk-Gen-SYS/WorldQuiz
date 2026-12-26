let questions = [];
let currentIndex = 0;
let score = 0;

function showScreen(id) {
  document.querySelectorAll("main").forEach(el => el.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function goHome() {
  document.getElementById("score-box").classList.add("hidden");
  document.getElementById("exit-game-btn").classList.add("hidden");
  showScreen("menu-screen");
}

function openContinents() {
  showScreen("continent-screen");
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startGame(mode, continent = "all") {
  score = 0;
  currentIndex = 0;
  document.getElementById("score").textContent = score;
  document.getElementById("score-box").classList.remove("hidden");
  document.getElementById("exit-game-btn").classList.remove("hidden");

  if (mode === "flags") {
    const pool = continent === "all" ? countries : countries.filter(c => c.continent === continent);
    questions = shuffle(pool).map(item => ({
      img: `https://flagcdn.com/w320/${item.code}.png`,
      text: "Чей это флаг?",
      answer: item.name,
      options: buildOptions(item.name, pool.map(c => c.name)),
      fact: `Столица: ${item.capital}.`
    }));
  } else if (mode === "capitals") {
    questions = shuffle(countries).map(item => ({
      img: `https://flagcdn.com/w320/${item.code}.png`,
      text: `Столица страны: ${item.name}?`,
      answer: item.capital,
      options: buildOptions(item.capital, countries.map(c => c.capital)),
      fact: `${item.capital} — столица государства ${item.name}.`
    }));
  } else if (mode === "tricky") {
    questions = shuffle(trickyFlags).map(item => ({
      img: item.img,
      text: "Чей это флаг?",
      answer: item.name,
      options: buildOptions(item.name, trickyFlags.map(t => t.name)),
      fact: item.fact
    }));
  } else if (mode === "history") {
    questions = shuffle(historicalFlags).map(item => ({
      img: item.img,
      text: "Какой стране и периоду принадлежит этот флаг?",
      answer: item.name,
      options: buildOptions(item.name, historicalFlags.map(h => h.name)),
      fact: item.fact
    }));
  }

  document.getElementById("q-total").textContent = questions.length;
  showScreen("game-screen");
  renderQuestion();
}

function buildOptions(correct, allValues) {
  const wrong = shuffle(allValues.filter(v => v !== correct)).slice(0, 3);
  return shuffle([correct, ...wrong]);
}

function renderQuestion() {
  const q = questions[currentIndex];
  document.getElementById("q-num").textContent = currentIndex + 1;
  document.getElementById("question-text").textContent = q.text;

  const imgEl = document.getElementById("flag-img");
  const errEl = document.getElementById("img-error");
  errEl.classList.add("hidden");

  if (q.img) {
    imgEl.onload = () => {
      imgEl.classList.remove("hidden");
      errEl.classList.add("hidden");
    };
    imgEl.onerror = () => {
      imgEl.classList.add("hidden");
      errEl.classList.remove("hidden");
    };
    imgEl.src = q.img;
  } else {
    imgEl.classList.add("hidden");
    errEl.classList.remove("hidden");
  }

  const optionsEl = document.getElementById("options");
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(btn, opt, q);
    optionsEl.appendChild(btn);
  });

  document.getElementById("feedback").classList.add("hidden");
}

function checkAnswer(selectedBtn, chosen, q) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add("correct");
  });

  const feedbackText = document.getElementById("feedback-text");
  if (chosen === q.answer) {
    score++;
    document.getElementById("score").textContent = score;
    feedbackText.textContent = `✅ Верно! ${q.fact}`;
  } else {
    selectedBtn.classList.add("wrong");
    feedbackText.textContent = `❌ Неверно. Правильный ответ: ${q.answer}. ${q.fact}`;
  }

  document.getElementById("feedback").classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    document.getElementById("exit-game-btn").classList.add("hidden");
    document.getElementById("final-score").textContent = score;
    document.getElementById("final-total").textContent = questions.length;
    showScreen("result-screen");
  }
}
document.addEventListener("keydown", (event) => {
  const feedbackEl = document.getElementById("feedback");
  const gameScreen = document.getElementById("game-screen");

  // Срабатывает только во время игры, когда уже показан результат ответа
  if (
    !gameScreen.classList.contains("hidden") &&
    !feedbackEl.classList.contains("hidden")
  ) {
    if (event.key === "Enter" || event.key === "End" || event.key === "ArrowRight") {
      event.preventDefault();
      nextQuestion();
    }
  }
});