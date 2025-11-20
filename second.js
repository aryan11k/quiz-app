const userInfo = JSON.parse(localStorage.getItem("userData"));

const questionArray = [
  { num: 1, question: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: "Paris" },
  { num: 2, question: "What is the chemical symbol for water?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
  { num: 3, question: "What is the largest lake in the world?", options: ["Caspian Sea", "Lake Superior", "Lake Victoria", "Lake Baikal"], answer: "Caspian Sea" },
  { num: 4, question: "Which planet is known as the Red Planet?", options: ["Mars", "Venus", "Jupiter", "Saturn"], answer: "Mars" },
  { num: 5, question: "What is the capital of Japan?", options: ["Tokyo", "Seoul", "Beijing", "Bangkok"], answer: "Tokyo" },
  { num: 6, question: "Which river is the longest?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Amazon" },
  { num: 7, question: "What animal is Australia's national symbol?", options: ["Kangaroo", "Koala", "Emu", "Platypus"], answer: "Kangaroo" },
  { num: 8, question: "Which is not a gas giant?", options: ["Mars", "Jupiter", "Saturn", "Uranus"], answer: "Mars" },
  { num: 9, question: "Which is the largest island?", options: ["Greenland", "New Guinea", "Borneo", "Madagascar"], answer: "Greenland" },
  { num: 10, question: "Which is the hottest continent?", options: ["Africa", "Antarctica", "Asia", "Australia"], answer: "Africa" },
  
  { num: 11, question: "Which planet is closest to the sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: "Mercury" },
  { num: 12, question: "What is the chemical symbol of gold?", options: ["Ag", "Au", "Gd", "Go"], answer: "Au" },
  { num: 13, question: "Which is the tallest mountain in the world?", options: ["Mount Everest", "K2", "Kangchenjunga", "Makalu"], answer: "Mount Everest" },
  { num: 14, question: "Who invented the telephone?", options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "James Watt"], answer: "Alexander Graham Bell" },
  { num: 15, question: "Which gas do humans breathe in?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: "Oxygen" },
  { num: 16, question: "Who painted the Mona Lisa?", options: ["Leonardo da Vinci", "Pablo Picasso", "Michelangelo", "Van Gogh"], answer: "Leonardo da Vinci" },
  { num: 17, question: "What is the boiling point of water?", options: ["100°C", "90°C", "120°C", "80°C"], answer: "100°C" },
  { num: 18, question: "Which organ purifies blood in the human body?", options: ["Kidney", "Heart", "Lungs", "Liver"], answer: "Kidney" },
  { num: 19, question: "Which country is called the Land of Rising Sun?", options: ["Japan", "China", "Thailand", "South Korea"], answer: "Japan" },
  { num: 20, question: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },

  { num: 21, question: "What is the currency of the USA?", options: ["Dollar", "Euro", "Pound", "Yen"], answer: "Dollar" },
  { num: 22, question: "Which bird is a universal symbol of peace?", options: ["Dove", "Eagle", "Parrot", "Peacock"], answer: "Dove" },
  { num: 23, question: "Which metal is liquid at room temperature?", options: ["Mercury", "Sodium", "Lead", "Iron"], answer: "Mercury" },
  { num: 24, question: "What is the fastest land animal?", options: ["Cheetah", "Lion", "Horse", "Tiger"], answer: "Cheetah" },
  { num: 25, question: "Which ocean is the largest?", options: ["Pacific", "Atlantic", "Indian", "Arctic"], answer: "Pacific" },
  { num: 26, question: "What is the square root of 64?", options: ["6", "8", "10", "12"], answer: "8" },
  { num: 27, question: "Who is the author of 'Harry Potter'?", options: ["J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin", "C.S. Lewis"], answer: "J.K. Rowling" },
  { num: 28, question: "Which blood group is called the universal donor?", options: ["O-", "O+", "AB-", "AB+"], answer: "O-" },
  { num: 29, question: "Which is the largest desert in the world?", options: ["Sahara", "Gobi", "Kalahari", "Arabian"], answer: "Sahara" },
  { num: 30, question: "Which is the coldest planet in the solar system?", options: ["Neptune", "Uranus", "Saturn", "Pluto"], answer: "Neptune" },

  { num: 31, question: "Which is the national fruit of India?", options: ["Mango", "Banana", "Apple", "Orange"], answer: "Mango" },
  { num: 32, question: "Who is known as the father of computers?", options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"], answer: "Charles Babbage" },
  { num: 33, question: "What is the hardest natural substance?", options: ["Diamond", "Gold", "Platinum", "Steel"], answer: "Diamond" },
  { num: 34, question: "Which vitamin is produced when exposed to sunlight?", options: ["Vitamin D", "Vitamin A", "Vitamin C", "Vitamin E"], answer: "Vitamin D" },
  { num: 35, question: "Which is the smallest continent?", options: ["Australia", "Europe", "South America", "Antarctica"], answer: "Australia" },
  { num: 36, question: "Which instrument is used to measure earthquakes?", options: ["Seismograph", "Barometer", "Thermometer", "Hygrometer"], answer: "Seismograph" },
  { num: 37, question: "Who discovered gravity?", options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Copernicus"], answer: "Isaac Newton" },
  { num: 38, question: "What is the capital of Canada?", options: ["Ottawa", "Toronto", "Vancouver", "Montreal"], answer: "Ottawa" },
  { num: 39, question: "Which animal is known as the 'Ship of the Desert'?", options: ["Camel", "Horse", "Donkey", "Yak"], answer: "Camel" },
  { num: 40, question: "What is the freezing point of water?", options: ["0°C", "10°C", "5°C", "-5°C"], answer: "0°C" },

  { num: 41, question: "Which gas is essential for photosynthesis?", options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"], answer: "Carbon Dioxide" },
  { num: 42, question: "What is the national sport of Japan?", options: ["Sumo Wrestling", "Karate", "Baseball", "Judo"], answer: "Sumo Wrestling" },
  { num: 43, question: "Who was the first man to step on the Moon?", options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"], answer: "Neil Armstrong" },
  { num: 44, question: "Which planet is known as the 'Blue Planet'?", options: ["Earth", "Neptune", "Uranus", "Venus"], answer: "Earth" },
  { num: 45, question: "Which part of the plant conducts photosynthesis?", options: ["Leaf", "Stem", "Root", "Flower"], answer: "Leaf" },
  { num: 46, question: "Which is the largest mammal?", options: ["Blue Whale", "Elephant", "Giraffe", "Rhino"], answer: "Blue Whale" },
  { num: 47, question: "Which is the national flower of India?", options: ["Lotus", "Rose", "Sunflower", "Lily"], answer: "Lotus" },
  { num: 48, question: "What is the capital of Italy?", options: ["Rome", "Venice", "Milan", "Florence"], answer: "Rome" },
  { num: 49, question: "What is the chemical symbol of Iron?", options: ["Fe", "Ir", "In", "Io"], answer: "Fe" },
  { num: 50, question: "Which gas do plants release during photosynthesis?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], answer: "Oxygen" },
];

let currentIndex = 0;
const userAnswers = new Array(questionArray.length).fill(null);

const navbar = createNavbar();
document.body.appendChild(navbar);

const container = createContainer();
document.body.appendChild(container);

const btnWrapper = document.createElement("div");
btnWrapper.style.display = "flex";
btnWrapper.style.justifyContent = "center";
btnWrapper.style.marginTop = "15px";
btnWrapper.style.gap = "10px";
document.body.appendChild(btnWrapper);

const nextBtn = createNextButton();
btnWrapper.appendChild(nextBtn);

const submitBtn = createSubmitButton();
btnWrapper.appendChild(submitBtn);

const resultBox = createResultBox();
document.body.appendChild(resultBox);

questionArray.forEach((q, index) => {
  const btn = document.createElement("button");
  btn.textContent = q.num;
  btn.style.padding = "8px 12px";
  btn.style.border = "1px solid #ccc";
  btn.style.borderRadius = "6px";
  btn.style.backgroundColor = "#f1f1f1";
  btn.style.cursor = "pointer";
  btn.style.fontSize = "14px";
  btn.style.transition = "all 0.3s";
  btn.addEventListener("mouseover", () => (btn.style.backgroundColor = "#007bff", btn.style.color = "#fff"));
  btn.addEventListener("mouseout", () => (btn.style.backgroundColor = "#f1f1f1", btn.style.color = "#000"));

  btn.addEventListener("click", () => {
    currentIndex = index;
    renderQuestion();
  });
  navbar.appendChild(btn);
});

function renderQuestion() {
  const q = questionArray[currentIndex];
  container.innerHTML = `<h3 style="margin-bottom:15px; font-size:20px; color:#007bff;">Q${q.num}: ${q.question}</h3>`;

  q.options.forEach((opt) => {
    const optionDiv = document.createElement("div");
    optionDiv.style.marginBottom = "10px";
    optionDiv.style.padding = "10px 15px";
    optionDiv.style.border = "1px solid #ccc";
    optionDiv.style.borderRadius = "6px";
    optionDiv.style.backgroundColor = "#fafafa";
    optionDiv.style.cursor = "pointer";
    optionDiv.style.transition = "all 0.3s";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = opt;
    input.style.marginRight = "10px";
    if (userAnswers[currentIndex] === opt) input.checked = true;

    optionDiv.appendChild(input);
    optionDiv.appendChild(document.createTextNode(opt));
    container.appendChild(optionDiv);

    optionDiv.addEventListener("mouseover", () => (optionDiv.style.backgroundColor = "#e9f3ff"));
    optionDiv.addEventListener("mouseout", () => {
      if (!input.checked) optionDiv.style.backgroundColor = "#fafafa";
    });

    input.addEventListener("change", () => {
      document.querySelectorAll('input[name="option"]').forEach((el) => {
        el.parentNode.style.backgroundColor = "#fafafa";
      });
      optionDiv.style.backgroundColor = "#d6ebff";
    });
  });

  nextBtn.style.display = currentIndex < questionArray.length - 1 ? "inline" : "none";
  submitBtn.style.display = currentIndex === questionArray.length - 1 ? "inline" : "none";
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (selected) userAnswers[currentIndex] = selected.value;
  currentIndex++;
  renderQuestion();
});

submitBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (selected) userAnswers[currentIndex] = selected.value;

  resultBox.style.display = "block";
  resultBox.innerHTML = `<h3 style="color:#007bff;">${userInfo.name}, your result:</h3>`;

  let score = 0;

  questionArray.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    const correctAnswer = q.answer;
    const isCorrect = userAnswer === correctAnswer;
    const isUnattempted = userAnswer === null;

    const questionDiv = document.createElement("div");
    questionDiv.style.border = "1px solid #ddd";
    questionDiv.style.padding = "15px";
    questionDiv.style.marginBottom = "15px";
    questionDiv.style.borderRadius = "8px";
    questionDiv.style.backgroundColor = "#fff";
    questionDiv.style.boxShadow = "0 2px 6px rgba(0,0,0,0.05)";

    const qHeading = document.createElement("h4");
    qHeading.textContent = `Q${q.num}: ${q.question}`;
    qHeading.style.marginBottom = "8px";
    qHeading.style.color = "#333";
    questionDiv.appendChild(qHeading);

    q.options.forEach((option) => {
      const p = document.createElement("p");
      p.textContent = option;
      p.style.padding = "6px 10px";
      p.style.borderRadius = "5px";
      p.style.margin = "4px 0";

      if (isUnattempted) {
        if (option === correctAnswer) {
          p.style.backgroundColor = "#ccffcc";
        }
      } else if (option === userAnswer && userAnswer !== correctAnswer) {
        p.style.backgroundColor = "#ffcccc";
      } else if (option === userAnswer && isCorrect) {
        p.style.backgroundColor = "#ccffcc";
      }
      questionDiv.appendChild(p);
    });

    const status = document.createElement("p");
    status.style.fontWeight = "bold";
    status.style.marginTop = "8px";
    if (isUnattempted) {
      status.textContent = `Not Attempted ❓ (Correct: ${correctAnswer})`;
      status.style.color = "#b38f00";
    } else if (isCorrect) {
      status.textContent = "Correct ✅";
      status.style.color = "#28a745";
      score++;
    } else {
      status.textContent = `Wrong ❌ (Correct: ${correctAnswer})`;
      status.style.color = "#dc3545";
    }
    questionDiv.appendChild(status);

    resultBox.appendChild(questionDiv);
  });

  resultBox.innerHTML += `<h3 style="color:#007bff;">Total Score: ${score} / ${questionArray.length}</h3>`;
  resultBox.innerHTML += `<h3 style="color:#17a2b8;">Percentage: ${(score / questionArray.length) * 100}%</h3>`;
  container.style.display = "none";
  nextBtn.style.display = "none";
  submitBtn.style.display = "none";
  navbar.style.display = "none";
});

renderQuestion();

function createNavbar() {
  const navbar = document.createElement("div");
  navbar.style.display = "flex";
  navbar.style.flexWrap = "wrap";
  navbar.style.gap = "8px";
  navbar.style.justifyContent = "center";
  navbar.style.margin = "20px auto";
  navbar.style.padding = "15px";
  navbar.style.backgroundColor = "#f9f9f9";
  navbar.style.border = "1px solid #ddd";
  navbar.style.borderRadius = "8px";
  navbar.style.boxShadow = "0 2px 6px rgba(0,0,0,0.05)";
  navbar.style.width = "90%";
  return navbar;
}

function createContainer() {
  const container = document.createElement("div");
  container.id = "questionContainer";
  container.style.display = "flex";
  container.style.flexDirection = "column";
  container.style.alignItems = "flex-start";
  container.style.padding = "25px";
  container.style.border = "1px solid #ddd";
  container.style.borderRadius = "10px";
  container.style.width = "90%";
  container.style.margin = "0 auto";
  container.style.backgroundColor = "#fff";
  container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
  container.style.fontSize = "16px";
  container.style.fontFamily = "Segoe UI, Arial, sans-serif";
  container.style.color = "#333";
  container.style.lineHeight = "1.6";
  container.style.marginTop = "20px";
  return container;
}

function createNextButton() {
  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next ➡️";
  styleButton(nextBtn, "#007bff", "#0056b3");
  return nextBtn;
}

function createSubmitButton() {
  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Submit ✅";
  submitBtn.style.display = "none";
  styleButton(submitBtn, "#28a745", "#1e7e34");
  return submitBtn;
}

function styleButton(btn, color, hoverColor) {
  btn.style.padding = "12px 24px";
  btn.style.backgroundColor = color;
  btn.style.color = "#fff";
  btn.style.border = "none";
  btn.style.borderRadius = "6px";
  btn.style.cursor = "pointer";
  btn.style.fontSize = "16px";
  btn.style.fontWeight = "600";
  btn.style.transition = "all 0.3s";
  btn.addEventListener("mouseover", () => (btn.style.backgroundColor = hoverColor));
  btn.addEventListener("mouseout", () => (btn.style.backgroundColor = color));
}

function createResultBox() {
  const resultBox = document.createElement("div");
  resultBox.style.display = "none";
  resultBox.style.padding = "25px";
  resultBox.style.border = "1px solid #ddd";
  resultBox.style.borderRadius = "10px";
  resultBox.style.backgroundColor = "#f9f9f9";
  resultBox.style.marginTop = "25px";
  resultBox.style.fontSize = "16px";
  resultBox.style.fontFamily = "Segoe UI, Arial, sans-serif";
  resultBox.style.color = "#333";
  resultBox.style.lineHeight = "1.6";
  resultBox.style.textAlign = "left";
  resultBox.style.width = "90%";
  resultBox.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
  resultBox.style.margin = "0 auto";
  return resultBox;
}
