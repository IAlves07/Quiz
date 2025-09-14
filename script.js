const questions = [
  {
    question: "Qual é o maior animal do mundo?",
    answers: [
      { id: 1, text: "Tubarão", correct: false },
      { id: 2, text: "Baleia Azul", correct: true },
      { id: 3, text: "Elefante", correct: false },
      { id: 4, text: "Girafa", correct: false },
    ],
  },
  {
    question: "Qual planeta é conhecido como o Planeta Vermelho?",
    answers: [
      { id: 1, text: "Vênus", correct: false },
      { id: 2, text: "Marte", correct: true },
      { id: 3, text: "Júpiter", correct: false },
      { id: 4, text: "Saturno", correct: false },
    ],
  },
  {
    question: "Quem pintou a Mona Lisa?",
    answers: [
      { id: 1, text: "Vincent van Gogh", correct: false },
      { id: 2, text: "Pablo Picasso", correct: false },
      { id: 3, text: "Leonardo da Vinci", correct: true },
      { id: 4, text: "Claude Monet", correct: false },
    ],
  },
  {
    question: "Qual é o país mais populoso do mundo?",
    answers: [
      { id: 1, text: "Índia", correct: true },
      { id: 2, text: "China", correct: false },
      { id: 3, text: "Estados Unidos", correct: false },
      { id: 4, text: "Indonésia", correct: false },
    ],
  },
  {
    question: "Qual é o elemento químico representado pelo símbolo 'O'?",
    answers: [
      { id: 1, text: "Ouro", correct: false },
      { id: 2, text: "Oxigênio", correct: true },
      { id: 3, text: "Prata", correct: false },
      { id: 4, text: "Ósmio", correct: false },
    ],
  },
  {
    question: "Em que continente fica o Egito?",
    answers: [
      { id: 1, text: "Ásia", correct: false },
      { id: 2, text: "Europa", correct: false },
      { id: 3, text: "África", correct: true },
      { id: 4, text: "América", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.dataset.correct = answer.correct;
    button.classList.add("btn");
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function selectAnswer(e) {
  const selectedBtn = e.target;

  // só o selecionado fica preto
  selectedBtn.style.background = "#000";
  selectedBtn.style.color = "#fff";

  // bloqueia todos os botões para não poder clicar de novo
  Array.from(answerButtons.children).forEach((button) => {
    button.disabled = true;
  });

  // conta ponto apenas se for correta
  if (selectedBtn.dataset.correct === "true") {
    score++;
  }

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Jogar Novamente";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
