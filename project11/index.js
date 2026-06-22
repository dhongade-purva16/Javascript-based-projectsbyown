const inputBox = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const error = document.getElementById("error");
const notelists = document.querySelector(".notelists");
const searchInput = document.getElementById("searchNote");

let notes = [
  { id: 1, text: "Learn JS" },
  { id: 2, text: "Learn React" },
  { id: 3, text: "Buy Milk" },
];

let editingId = null;

// Local Storage Functions

const saveToStorage = () => {
  localStorage.setItem("notes", JSON.stringify(notes));
};

const loadNotes = () => {
  const storedNotes = localStorage.getItem("notes");

  if (storedNotes !== null) {
    notes = JSON.parse(storedNotes);
  }

  renderNotes(notes);
};

//Add / Edit Functions

const addNote = (userInput) => {
  userInput = userInput.trim();

  if (userInput === "") {
    error.textContent = "Please enter a valid note!";
    return;
  }

  if (editingId === null) {
    const note = {
      id: notes.length + 1,
      text: userInput,
    };

    notes.push(note);
  } else {
    const noteToEdit = notes.find((note) => note.id === editingId);  // this gives us one object return 

    noteToEdit.text = userInput;
  }

  saveToStorage();
  renderNotes(notes);

  inputBox.value = "";
  editingId = null;
};

const startEdit = (id) => {
  const note = notes.find((note) => note.id === id);

  inputBox.value = note.text;
  editingId = id;
};

//   Delete Function
const deleteNote = (id) => {
  const index = notes.findIndex((note) => note.id === id);

  notes.splice(index, 1);

  if (editingId === id) {
    editingId = null;
    inputBox.value = "";
  }

  saveToStorage();
  renderNotes(notes);
};

//  Search Function
const searchNotes = (searchText) => {
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchText.toLowerCase()),
  );

  renderNotes(filteredNotes);
};

// Render Function
const renderNotes = (data) => {
  notelists.textContent = "";

  for (let i = 0; i < data.length; i++) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = data[i].text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    deleteBtn.addEventListener("click", () => {
      deleteNote(data[i].id);
    });

    editBtn.addEventListener("click", () => {
      startEdit(data[i].id);
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    notelists.appendChild(li);
  }
};

//Event Listeners

addBtn.addEventListener("click", () => {
  error.textContent = "";
  addNote(inputBox.value);
});

searchInput.addEventListener("input", () => {
  searchNotes(searchInput.value);
});

//App Start
loadNotes();
