const questions = [
  {
    image: "muda-de-laranja-bahia-mondini-plantas.webp",
    text: "¿Cómo se dice correctamente? ___ naranja está deliciosa.",
    options: ["Esta", "Esa", "Aquella"],
    answer: "Esta"
  },
  {
    image: "download.jpeg",
    text: "___ montañas en la distancia son enormes.",
    options: ["Estas", "Esas", "Aquellas"],
    answer: "Aquellas"
  },
  {
    image: "A_small_cup_of_coffee.JPG",
    text: "¿Puedes pasarme ___ taza de café que está cerca de ti?",
    options: ["Esta", "Esa", "Aquella"],
    answer: "Esa"
  },
  {
    image: "sonhar-com-sapatos-olook.jpg",
    text: "___ zapatos aquí son nuevos.",
    options: ["Estos", "Esos", "Aquellos"],
    answer: "Estos"
  }
];

let currentQuestion = 0;
let score = 0;

const image = document.getElementById("question-image");
const text = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const scoreDisplay = document.getElementById("score");
const nextButton = document.getElementById("next-button");

function showQuestion() {
  const q = questions[currentQuestion];
  image.src = q.image;
  text.textContent = q.text;
  optionsContainer.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    optionsContainer.appendChild(btn);
  });

  nextButton.style.display = "none";
}

function checkAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    alert("✅ ¡Correcto!");
    score++;
  } else {
    alert(`❌ Incorrecto. La respuesta correcta es "${correct}".`);
  }

  scoreDisplay.textContent = `Puntuación: ${score}`;
  nextButton.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    alert(`🎉 Juego terminado. Tu puntuación final: ${score}/${questions.length}`);
    currentQuestion = 0;
    score = 0;
    scoreDisplay.textContent = `Puntuación: ${score}`;
    showQuestion();
  }
}

showQuestion();

