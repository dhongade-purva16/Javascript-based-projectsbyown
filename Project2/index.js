const inputBox = document.getElementById("Userinput");
const button = document.getElementById("ClickBtn");
const outputBox = document.getElementById("outputBox");

// const outputstyle = "Your Age is years";

button.addEventListener("click", function () {

  const uservalue = inputBox.value;

  const Birthyear = Number(uservalue);

  const currentyear = new Date().getFullYear();

  const output = currentyear - Birthyear;

  outputBox.textContent = `Your Age is ${output} years`;
});
