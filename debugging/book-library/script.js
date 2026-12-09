function renderTable() {
  let table = document.getElementById("display");

  let rowsNumber = table.rows.length;
  //delete old table
  for (let n = rowsNumber - 1; n > 0; n--) {
    table.deleteRow(n);
  }

  myLibrary.forEach(function (book) {
    let row = table.insertRow();
    let cellTitle = row.insertCell();
    cellTitle.innerHTML = book.title;
    let cellAuthor = row.insertCell();
    cellAuthor.innerHTML = book.author;
    let cellPages = row.insertCell();
    cellPages.innerHTML = book.pages;

    let cellCheck = row.insertCell();
    let readBtn = document.createElement("button");
    readBtn.className = "btn btn-success";
    readBtn.textContent = book.check ? "Yes" : "No";
    readBtn.addEventListener("click", function () {
      book.check = !book.check;
      renderTable();
    });
    cellCheck.appendChild(readBtn);

    let cellDelete = row.insertCell();
    let deleteBox = document.createElement("input");
    deleteBox.type = "checkbox";
    deleteBox.checked = book.toDelete;
    deleteBox.addEventListener("change", function () {
      book.toDelete = deleteBox.checked;
    });
    cellDelete.appendChild(deleteBox);
  });
}

let myLibrary = [];

window.addEventListener("load", function (e) {
  populateStorage();
  renderTable();
});

function populateStorage() {
  if (myLibrary.length == 0) {
    let book1 = new Book("Robison Crusoe", "Daniel Defoe", "252", true);
    let book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      "127",
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
  }
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const check = document.getElementById("check");
const form = document.getElementById("book-form");
const deleteSelectedBtn = document.getElementById("delete-selected");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  addNewBook();
});

function addNewBook() {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = pagesInput.value;
  const selectedStatus = document.querySelector(
    'input[name="readStatus"]:checked'
  );

  if (!title || !author || !pages || !selectedStatus) {
    alert("Please fill all fields!");
    return;
  }

  myLibrary.push(
    new Book(title, author, pages, selectedStatus.value === "read")
  );
  form.reset();
  renderTable();
}

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
  this.toDelete = false;
}

function deleteSelected() {
  const marked = myLibrary.filter((book) => book.toDelete);

  if (marked.length === 0) {
    alert("Tick at least one book to delete.");
    return;
  }

  if (!confirm(`Delete ${marked.length} book(s)?`)) return;

  myLibrary = myLibrary.filter((book) => !book.toDelete);
  renderTable();
}

deleteSelectedBtn.addEventListener("click", deleteSelected);
