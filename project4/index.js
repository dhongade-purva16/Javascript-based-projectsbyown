const buttons = document.querySelectorAll(".colorBtn");
const container = document.querySelector(".color-container");

for (let button of buttons) {
  button.addEventListener("click", function () {
    const identifyBtn = this.id;

    if ((container.style.backgroundColor === identifyBtn))
      container.style.backgroundColor = "black";
    else container.style.backgroundColor = identifyBtn;
  });
}
