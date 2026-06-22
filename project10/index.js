// EXPENSE TRACKER

const ExpName = document.getElementById("name");
const ExpAmount = document.getElementById("amount");
const AddBtn = document.getElementById("AddBtn");
const ExpList = document.getElementById("expenselist");
const InputBox = document.querySelector(".InputBox");
const error = document.createElement("p");
const totalBox = document.getElementById("totalBox");

const expenses = [];

const renderExpenses = () => {
  ExpList.textContent = "";
  for (let i = 0; i < expenses.length; i++) {
    const listItems = document.createElement("li");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    listItems.textContent = `${expenses[i].Name} : ${expenses[i].Amount}`;
    ExpList.appendChild(listItems);
    listItems.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", function () {
      expenses.splice(i, 1);  
      UpdateTotal();
      renderExpenses();
    });
  }
};

const UpdateTotal = () => {
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].Amount;
  }
  totalBox.textContent = `Total : ${total}`;
};

//EVENT LISTENER

AddBtn.addEventListener("click", function () {
  error.textContent = "";
  //input Validation
  const CleanName = ExpName.value.trim();
  const Amount = ExpAmount.value.trim();

  if (CleanName === "" || Amount === "" || Amount<0) {
    error.textContent = "Plzz Enter Valid Input...";
    InputBox.appendChild(error);
    return;
  } else {
    const CleanAmount = Number(Amount);
    const expense = {
      Name: CleanName,
      Amount: CleanAmount,
    };
    expenses.push(expense);
    UpdateTotal();
    renderExpenses();
    ExpAmount.value = "";
    ExpName.value = "";
  }
});
