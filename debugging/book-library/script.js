const myLibrary = [];

window.addEventListener("load", function (e) {
  populateStorage();
});

function populateStorage() {
  if (myLibrary.length == 0) {
    const book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
    const book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
  }
  render();
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const checkInput = document.getElementById("check");

function submit() {
  const titleValue = titleInput.value.trim();
  const authorValue = authorInput.value.trim();
  const pageCount = Number(pagesInput.value);

  if (!titleValue || !authorValue || !pagesInput.value.trim()) {
    alert("Please fill all fields!");
    return false;
  }
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    alert("Page count must be a positive whole number.");
    return false;
  }
  const book = new Book(titleValue, authorValue, pageCount, checkInput.checked);
  myLibrary.push(book);

  titleInput.value = authorInput.value = pagesInput.value = "";
  checkInput.checked = false;
  render();
}

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function render() {
  const tbody = document.querySelector("#display tbody");
  tbody.replaceChildren();

  //insert updated row and cells
  for (const book of myLibrary) {
    const row = tbody.insertRow();
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);
    titleCell.textContent = book.title;
    authorCell.textContent = book.author;
    pagesCell.textContent = book.pages;

    //add and wait for action for read/unread button
    const changeBtn = document.createElement("button");

    changeBtn.className = "btn btn-success";
    wasReadCell.appendChild(changeBtn);
    changeBtn.textContent = book.check ? "Yes" : "No";
    changeBtn.addEventListener("click", function () {
      book.check = !book.check;
      render();
    });

    createDeleteBtn(book, deleteCell);
  }
}

function createDeleteBtn(book, cell) {
  // add delete button to every row and render again
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-warning";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", function () {
    const index = myLibrary.indexOf(book);
    if (index !== -1) myLibrary.splice(index, 1);
    render();
  });
  cell.appendChild(deleteBtn);
}

document.getElementById("submit-btn").addEventListener("click", submit);
