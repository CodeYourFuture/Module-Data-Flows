const myLibrary = [];

const titleEl = document.getElementById("title");
const authorEl = document.getElementById("author");
const pagesEl = document.getElementById("pages");
const checkEl = document.getElementById("check");
const messageBoxEl = document.getElementById("message-box");
const bookForm = document.getElementById("book-form");

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function populateStorage() {
  if (myLibrary.length === 0) {
    const book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
    const book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1, book2);
  }
}

function handleFormSubmit(event) {
  event.preventDefault();

  const cleanTitle = titleEl.value.trim();
  const cleanAuthor = authorEl.value.trim();
  const pageCount = Number(pagesEl.value);

  if (cleanTitle === "" || cleanAuthor === "") {
    alert("Please input title and author.");
    return;
  }

  if (Number.isNaN(pageCount) || pageCount < 1) {
    alert("Please submit page number with 1 or more than 1.");
    return;
  }

  const book = new Book(cleanTitle, cleanAuthor, pageCount, checkEl.checked);
  myLibrary.push(book);
  render();
}

function toggleReadStatus(index) {
  myLibrary[index].check = !myLibrary[index].check;
  render();
}

function deleteBook(index) {
  const deletedTitle = myLibrary[index].title;
  myLibrary.splice(index, 1);
  render();

  messageBoxEl.textContent = `You've deleted title: ${deletedTitle}`;
  messageBoxEl.className = "alert alert-warning mt-3";
  setTimeout(function () {
    messageBoxEl.textContent = "";
    messageBoxEl.className = "mt-3";
  }, 3000);
}

function render() {
  const tableBody = document.querySelector("#display tbody");
  tableBody.innerHTML = "";

  for (let i = 0; i < myLibrary.length; i++) {
    const row = tableBody.insertRow();
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);

    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    const changeButton = document.createElement("button");
    changeButton.className = "btn btn-success";
    changeButton.textContent = myLibrary[i].check ? "Yes" : "No";
    changeButton.addEventListener("click", function () {
      toggleReadStatus(i);
    });
    wasReadCell.appendChild(changeButton);

    const delButton = document.createElement("button");
    delButton.className = "btn btn-warning";
    delButton.textContent = "Delete";
    delButton.addEventListener("click", function () {
      deleteBook(i);
    });
    deleteCell.appendChild(delButton);
  }
}

function init() {
  populateStorage();
  render();
  bookForm.addEventListener("submit", handleFormSubmit);
}

window.addEventListener("load", init);