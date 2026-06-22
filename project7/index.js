// const inputBox = document.getElementById("inputvalue");
// const button = document.getElementById("addtask");
// const Box = document.getElementById("box");
// const error = document.getElementById("error");

// // const input = inputBox.value;

// button.addEventListener("click", function () {
//   error.textContent = "";
//   const input = inputBox.value;
//   const clean = input.trim(); // for if user only enter space then it will also go for error msg
//   if (clean === "") {
//     error.textContent = "⚠ Please enter the task!";
//   } else {
//     const lists = document.createElement("li");
//     lists.textContent = clean;
//     Box.appendChild(lists);
//     inputBox.value = "";

//     // EDIT BUTTON
//     const edit = document.createElement("button");
//     edit.style.height = "50px";
//     edit.style.width = "100px";
//     edit.style.backgroundColor = "yellow";
//     edit.textContent = "Edit";
//     lists.appendChild(edit);

//     edit.addEventListener("click", function () {
//       const newInputBox = document.createElement("input");
//       const InputText = lists.textContent;
//       newInputBox.value = InputText;
//       lists.textContent = "";
//       lists.appendChild(newInputBox);
//     });
//   }
// });

const inputBox = document.getElementById("inputBox");
const button = document.getElementById("addTask");
const Box = document.getElementById("Box");
const error = document.getElementById("error");

button.addEventListener("click", function () {
  error.textContent = "";
  const input = inputBox.value;
  const userinput = input.trim();

  if (userinput === "") {
    error.textContent = "⚠️Please enter the Field!";
  } else {
    const list = document.createElement("li");
    const textInput = document.createElement("span");
    textInput.textContent = userinput;
    list.style.padding = "3px";
    list.appendChild(textInput);
    Box.appendChild(list);
    inputBox.value = "";

    
   
    //EDIT BUTTON
    const edit = document.createElement("button");
    edit.style.fontSize = "20px";
    edit.style.height = "50px";
    edit.style.width = "80px";
    edit.style.borderRadius = "10px";
    edit.style.backgroundColor = "black";
    edit.style.color = "yellow";
    edit.textContent = "Edit";
     list.style.display = "flex";
     list.style.justifyContent = "space-between";
    list.appendChild(edit);

    // EDIT BUTTON CLICK EVENT :
    edit.addEventListener("click", function () {
      const newInputBox = document.createElement("input");

      newInputBox.style.width = "560px";
      const InputText = textInput.textContent;
      newInputBox.value = InputText;
      textInput.textContent = "";
      list.appendChild(newInputBox);
 

      // SAVE BUTTON
      
      const save = document.createElement("button");
      save.style.backgroundColor = "black";
      save.textContent = "save";
      save.style.fontSize = "20px";
      list.appendChild(save);
      save.addEventListener("click", function () {
        const editedTask = newInputBox.value;
        textInput.textContent = editedTask;

        newInputBox.remove();
        save.remove();
      });
      

    });

    

    //DELETE BUTTON
    const deleteBtn = document.createElement("button");
      deleteBtn.style.fontSize = "20px";
      deleteBtn.style.height = "50px";
      deleteBtn.style.width = "80px";
      deleteBtn.style.borderRadius = "10px";
      deleteBtn.style.backgroundColor = "black";
      deleteBtn.style.color = "yellow";
      deleteBtn.textContent = "delete";
     
      list.appendChild(deleteBtn);

      //DELETE BUTTON CLICK EVENT :
      deleteBtn.addEventListener("click", function () {
        list.remove();
      });

  }
});
