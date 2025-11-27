const quizData = [
  {
    question: "Apa bahasa pemrograman utama untuk web?",
    options: ["Python", "HTML", "C++", "Java"],
    answer: "HTML",
  },
  {
    question: "Fungsi CSS digunakan untuk?",
    options: [
      "Struktur konten",
      "Style tampilan",
      "Logika program",
      "Database",
    ],
    answer: "Style tampilan",
  },
  {
    question: "JavaScript digunakan untuk?",
    options: [
      "Menambah interaksi",
      "Membuat database",
      "Mendesain UI",
      "Menulis dokumen",
    ],
    answer: "Menambah interaksi",
  },
];

let currentQuestion = 0;
let score = 0;
let answered = [];

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const scoreDisplay = document.getElementById("score");

function loadQuestion() {
  quiz.innerHTML = "";
  const q = quizData[currentQuestion];
  const questionEl = document.createElement("h2");
  questionEl.innerText = q.question;
  quiz.appendChild(questionEl);

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.innerText = option;

    // tampilkan jawaban sebelumnya jika ada
    if (answered[currentQuestion] !== undefined) {
      button.disabled = true;
      if (option === q.answer) button.classList.add("correct");
      if (
        option === answered[currentQuestion] &&
        answered[currentQuestion] !== q.answer
      ) {
        button.classList.add("wrong");
      }
    }

    button.addEventListener("click", () => checkAnswer(option, button));
    quiz.appendChild(button);
  });

  backBtn.disabled = currentQuestion === 0;
}

function checkAnswer(option, button) {
  const correct = quizData[currentQuestion].answer;
  if (option === correct) score++;
  answered[currentQuestion] = option;

  Array.from(document.getElementsByClassName("option")).forEach(
    (btn) => (btn.disabled = true)
  );
  loadQuestion();
  updateScore();
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < quizData.length - 1) currentQuestion++;
  loadQuestion();
  updateScore();
});

backBtn.addEventListener("click", () => {
  if (currentQuestion > 0) currentQuestion--;
  loadQuestion();
  updateScore();
});

function updateScore() {
  scoreDisplay.innerText = `Skor: ${score} / ${quizData.length}`;
}

loadQuestion();
updateScore();
