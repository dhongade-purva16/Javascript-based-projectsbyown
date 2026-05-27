const myname = "purviee";
const myage = "21";
const myskill = "DSA";
const mystatus = "Fresher";
const myself =
  " My favorate color is black . My hobby is to Play cricket and my dream is to get in life what i want  too be";

const name = document.getElementById("name");
const age = document.getElementById("age");
const skill = document.getElementById("skill");
const status = document.getElementById("status");
const about = document.getElementById("about");

name.textContent = `Hiee I am ${myname}`;
age.textContent = `AGE : ${myage}`;
skill.textContent = `SKILL : ${myskill}`;
status.textContent = `STATUS : ${mystatus}`;
about.textContent = `${myself}`;

// EVENT LISTENER
const card = document.querySelector(".card");
const button1 = document.getElementById("chnageBtn");

button1.addEventListener("click", function () {
  // document.body.style.backgroundColor = "lightpink";
  card.style.backgroundColor = "lightskyblue";
  name.textContent = "Theme Change!";
  name.style.color = "yellow";
});

const button2 = document.getElementById("darkmode");
button2.addEventListener("click", function () {
  // document.body.style.backgroundColor = "black";
  // // this internally make the bg black
  // button2.style.backgroundColor="white";
  // button2.style.color="black";

  //Toggeling
  //   WHAT TOGGLE DOES 🚀
  // If class NOT present:

  // ➡ add it

  // If class already present:

  // ➡ remove it

  // That’s it 😄
  document.body.classList.toggle("dark");
  document.body.classList.toggle("card");
});
