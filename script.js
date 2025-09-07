

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 60;

// === Elements ===
const startBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score-value");
const timerEl = document.getElementById("time-left");
const endScreen = document.getElementById("end-screen");
const feedbackEl = document.getElementById("feedback");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");


// === Functions ===
// Fetch questions from JSON before starting the quiz
async function loadQuestions() {
  try {
    const response = await fetch('questions.json');
    questions = await response.json();
  } catch (error) {
    alert('Could not load questions.json');
  }
}
// Start Quiz
startBtn.onclick = async function() {
  await loadQuestions();
  startQuiz();
};
restartBtn.onclick = startQuiz;

function startQuiz() {
  currentQ = 0; score = 0; timeLeft = 60;
  scoreEl.textContent = score;
  timerEl.textContent = timeLeft;
  startScreen.classList.add("hide");
  endScreen.classList.add("hide");
  quizScreen.classList.remove("hide");
  showQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) endQuiz();
  }, 1000);
}

function showQuestion() {
  feedbackEl.textContent = "";
  if (currentQ >= questions.length) { endQuiz(); return; }
  let q = questions[currentQ];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";
  q.answers.forEach((ans, idx) => {
    let btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = ans;
    btn.onclick = () => checkAnswer(idx);
    answersEl.appendChild(btn);
  });
}

function checkAnswer(idx) {
  let q = questions[currentQ];
  let correct = idx === q.correct;
  if (correct) {
    score += 10;
    feedbackEl.textContent = "Correct!";
  } else {
    score -= 2;
    feedbackEl.textContent = "Wrong!";
    timeLeft -= 5;
    if (timeLeft < 0) timeLeft = 0;
  }
  scoreEl.textContent = score;
  Array.from(answersEl.children).forEach((btn, bIdx) => {
    btn.classList.remove("correct", "wrong");
    btn.disabled = true;
    if (bIdx === q.correct) btn.classList.add("correct");
    else if (bIdx === idx) btn.classList.add("wrong");
  });
  setTimeout(() => {
    currentQ += 1;
    showQuestion();
  }, 900);
}

function endQuiz() {
  clearInterval(timer);
  quizScreen.classList.add("hide");
  endScreen.classList.remove("hide");
  finalScore.textContent = score;
}
