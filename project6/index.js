
const para1 = document.getElementById("para1");
const para2 = document.getElementById("para2");

const quotes = [
  {
    quote: "Success comes from consistency.",
    author: "Unknown",
  },
  {
    quote: "Small steps every day create big results.",
    author: "Robin Sharma",
  },
  {
    quote: "Discipline beats motivation.",
    author: "Jim Rohn",
  },
  {
    quote: "Your future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    quote: "Dream big, start small.",
    author: "Simon Sinek",
  },
  {
    quote: "Progress matters more than perfection.",
    author: "Unknown",
  },
  {
    quote: "Mistakes are proof that you are trying.",
    author: "Jennifer Lim",
  },
  {
    quote: "Hard work changes everything.",
    author: "Unknown",
  },
  {
    quote: "Confidence grows with practice.",
    author: "Brian Tracy",
  },
  {
    quote: "Stay patient and trust the process.",
    author: "Unknown",
  },
  {
    quote: "Push yourself a little more every day.",
    author: "Unknown",
  },
  {
    quote: "Learning never goes to waste.",
    author: "Benjamin Franklin",
  },
  {
    quote: "Believe in your potential.",
    author: "Les Brown",
  },
  {
    quote: "Focus on improvement, not comparison.",
    author: "Unknown",
  },
  {
    quote: "Every expert was once a beginner.",
    author: "Helen Hayes",
  },
  {
    quote: "Consistency creates confidence.",
    author: "Unknown",
  },
  {
    quote: "Success is built one day at a time.",
    author: "Zig Ziglar",
  },
  {
    quote: "Challenges help you grow stronger.",
    author: "Roy T. Bennett",
  },
  {
    quote: "Your mindset shapes your reality.",
    author: "Wayne Dyer",
  },
  {
    quote: "Keep going even when it feels difficult.",
    author: "Winston Churchill",
  },
];

const randomQuote = () => {
  const index = Math.floor(Math.random() * quotes.length);

  // const ans = quotes[index]
  // const quote =ans.quote;
  // const author = ans.author;
  const {quote ,author} = quotes[index];

  para1.textContent="Quote : " + quote;
  para2.textContent="Author : " + author;

};

randomQuote();
setInterval(randomQuote, 1000);
