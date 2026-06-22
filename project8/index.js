const questions = [
  {
    question: "Who is the CEO of Google?",
    options: ["Elon Musk", "Sundar Pichai", "Bill Gates", "Mark Zuckerberg"],
    answer: "Sundar Pichai",
  },

  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JavaScript", "CSS", "Python"],
    answer: "CSS",
  },

  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["style", "let", "click", "query"],
    answer: "let",
  },

  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Apple", "Netscape", "Google"],
    answer: "Netscape",
  },

  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },

  {
    question: "Which method is used to select an element by id?",
    options: [
      "querySelectorAll()",
      "getElementById()",
      "createElement()",
      "appendChild()",
    ],
    answer: "getElementById()",
  },

  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "##", "<!-- -->", "**"],
    answer: "//",
  },

  {
    question: "Which loop is best for iterating through an array?",
    options: ["for...of", "switch", "if", "try"],
    answer: "for...of",
  },

  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Digital Output Mode",
      "Document Output Manager",
    ],
    answer: "Document Object Model",
  },

  {
    question: "Which method removes an element from the page?",
    options: ["appendChild()", "remove()", "createElement()", "textContent()"],
    answer: "remove()",
  },
];

const h2 = document.getElementById("question");
const options = document.querySelectorAll(".option");
const button = document.getElementById("next");
const box = document.querySelector(".box");
const h1 = document.createElement("h1");
const para = document.createElement("p");
para.style.textAlign = "center";
para.style.fontSize = "35px";
para.style.padding = "20px";
para.style.backgroundColor = "lightyellow";
para.style.borderRadius = "50px";

let currentQue = 0;

const displayQuestion = () => {
  h2.textContent = questions[currentQue].question;
  for (let i = 0; i < options.length; i++) {
    options[i].textContent = questions[currentQue].options[i];
  }
};

const result = () => {
  box.textContent = "";
  h1.textContent = "🎉 Quiz Completed!";
  para.textContent = `${score}/10`;

  box.appendChild(h1);
  box.appendChild(para);
};

displayQuestion();

// Select Answer
let SelectedAnswer;
for (let option of options) {
  option.addEventListener("click", function () {
    SelectedAnswer = this.textContent;
  });
}

//Next Button
let score = 0;
button.addEventListener("click", function () {

  if (SelectedAnswer === questions[currentQue].answer) {
    score++;
  }

  if (currentQue === questions.length - 1) {
    result();
    return;
  }

  currentQue++;
  displayQuestion();
  SelectedAnswer = null;

});