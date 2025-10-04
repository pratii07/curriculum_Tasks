// Quiz Questions
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style System", "Creative Styling Sheet", "Colorful Style Syntax"],
    answer: "Cascading Style Sheets"
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const currentQuestion = questions[currentIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  currentQuestion.options.forEach(option => {
    console.log(option);

    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");

    
    button.addEventListener("click", () => selectAnswer(option, button));
    optionsEl.appendChild(button);
  });
}

function selectAnswer(selected, button) {
  const correct = questions[currentIndex].answer;

  if (selected === correct) {
    score++;
    button.style.backgroundColor = "green"; 
  } else {
    button.style.backgroundColor = "red";
  }

  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {

    document.body.innerHTML = `
      <h1>You scored ${score} out of ${questions.length}</h1>
      <button onclick="location.reload()">Try Again</button>
    `;
  }
});

// Initialize
if (questionEl) {
  loadQuestion();
  nextBtn.style.display = "none";
}
