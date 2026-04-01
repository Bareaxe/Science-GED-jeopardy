// =======================
// GED SCIENCE JEOPARDY DATA
// =======================

const categories = [
  {
    name: "Data & Graphs",
    questions: [
      { value: 100, q: "A graph shows a line rising left to right. What does this usually mean?", a: "As the x-value increases, the y-value increases (positive relationship)." },
      { value: 200, q: "A bar graph compares categories. What should you check first?", a: "The title, axis labels, and units." },
      { value: 300, q: "A scientist records 5 trials. Why is using multiple trials important?", a: "It reduces random error and makes results more reliable." },
      { value: 400, q: "A table shows mass in grams. A student reports the mass as kilograms. What mistake occurred?", a: "Unit conversion error (grams were not converted to kilograms)." },
      { value: 500, q: "If a graph has no units on the y-axis, what major problem occurs?", a: "You cannot interpret what the values represent or compare them accurately." }
    ]
  },
  {
    name: "Scientific Method",
    questions: [
      { value: 100, q: "What is the independent variable?", a: "The variable that is changed or manipulated." },
      { value: 200, q: "What is the dependent variable?", a: "The variable that is measured as the result." },
      { value: 300, q: "What is the purpose of a control group?", a: "To provide a baseline for comparison." },
      { value: 400, q: "A student says: 'Plants grow faster because music is playing.' What is missing?", a: "Evidence from data; correlation does not automatically mean causation." },
      { value: 500, q: "Why must an experiment control other variables?", a: "So the results can be linked to the independent variable and not other factors." }
    ]
  },
  {
    name: "Life Science",
    questions: [
      { value: 100, q: "What structure controls what enters and leaves the cell?", a: "The cell membrane." },
      { value: 200, q: "What is photosynthesis mainly used for in plants?", a: "To convert sunlight into chemical energy (glucose)." },
      { value: 300, q: "What is the main function of mitochondria?", a: "To produce energy (ATP) for the cell." },
      { value: 400, q: "A trait is passed from parents to offspring through what?", a: "Genes (DNA)." },
      { value: 500, q: "Why is biodiversity important to ecosystems?", a: "It increases ecosystem stability and resilience to change." }
    ]
  },
  {
    name: "Earth & Space",
    questions: [
      { value: 100, q: "What causes day and night on Earth?", a: "Earth’s rotation on its axis." },
      { value: 200, q: "What causes seasons?", a: "Earth’s tilt and revolution around the Sun." },
      { value: 300, q: "What is the water cycle process called when water vapor turns into liquid?", a: "Condensation." },
      { value: 400, q: "Why do coastal areas have milder temperatures than inland areas?", a: "Water has a high specific heat and changes temperature slowly." },
      { value: 500, q: "What is a major cause of earthquakes?", a: "Movement of tectonic plates along faults." }
    ]
  },
  {
    name: "Physical Science",
    questions: [
      { value: 100, q: "What is the difference between mass and weight?", a: "Mass is amount of matter; weight is gravitational force on that mass." },
      { value: 200, q: "If an object speeds up, what must be happening to it?", a: "A net force is acting on it." },
      { value: 300, q: "What is density?", a: "Mass divided by volume." },
      { value: 400, q: "Why does ice float in water?", a: "Ice is less dense than liquid water." },
      { value: 500, q: "Energy cannot be created or destroyed, only changed form. This is called what?", a: "The Law of Conservation of Energy." }
    ]
  }
];

// =======================
// GAME SETUP
// =======================

const board = document.getElementById("board");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalQuestion = document.getElementById("modalQuestion");
const modalAnswer = document.getElementById("modalAnswer");
const modalAnswerBox = document.getElementById("modalAnswerBox");
const dailyDoubleBox = document.getElementById("dailyDoubleBox");

const showAnswerBtn = document.getElementById("showAnswer");
const closeModalBtn = document.getElementById("closeModal");

let usedQuestions = new Set();

// Score
let score = 0;
const scoreDisplay = document.getElementById("score");
document.getElementById("plusScore").addEventListener("click", () => {
  score += 100;
  scoreDisplay.textContent = score;
});
document.getElementById("minusScore").addEventListener("click", () => {
  score -= 100;
  scoreDisplay.textContent = score;
});
document.getElementById("resetScore").addEventListener("click", () => {
  score = 0;
  scoreDisplay.textContent = score;
});

// Timer
let timerValue = 30;
let timerInterval = null;
const timerDisplay = document.getElementById("timerDisplay");

function updateTimer() {
  timerDisplay.textContent = timerValue;
}

document.getElementById("startTimer").addEventListener("click", () => {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    timerValue--;
    updateTimer();

    if (timerValue <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("⏰ Time is up!");
    }
  }, 1000);
});

document.getElementById("stopTimer").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

document.getElementById("resetTimer").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerValue = 30;
  updateTimer();
});

// Daily Double random selection
const dailyDoubleIndex = Math.floor(Math.random() * 25);

// =======================
// BUILD BOARD
// =======================

function buildBoard() {
  board.innerHTML = "";

  // Add categories row
  categories.forEach(cat => {
    const catDiv = document.createElement("div");
    catDiv.className = "category";
    catDiv.textContent = cat.name;
    board.appendChild(catDiv);
  });

  // Add question cells
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.textContent = `$${categories[col].questions[row].value}`;

      const questionID = `${col}-${row}`;

      cell.addEventListener("click", () => {
        if (usedQuestions.has(questionID)) return;

        usedQuestions.add(questionID);
        cell.classList.add("used");

        const qObj = categories[col].questions[row];

        openModal(categories[col].name, qObj.q, qObj.a, (col * 5 + row) === dailyDoubleIndex);
      });

      board.appendChild(cell);
    }
  }
}

buildBoard();

// =======================
// MODAL FUNCTIONS
// =======================

function openModal(category, question, answer, isDailyDouble) {
  modal.classList.remove("hidden");

  modalTitle.textContent = category;
  modalQuestion.textContent = question;
  modalAnswer.textContent = answer;

  modalAnswerBox.classList.add("hidden");

  if (isDailyDouble) {
    dailyDoubleBox.classList.remove("hidden");
  } else {
    dailyDoubleBox.classList.add("hidden");
  }
}

showAnswerBtn.addEventListener("click", () => {
  modalAnswerBox.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// Close modal if user clicks outside content
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});