let myLibrary = [];

window.addEventListener("load", function (e) {
  populateStorage();
  renderTable();
});

function populateStorage() {
  if (myLibrary.length == 0) {
    let book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
    let book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
  }
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const checkInput = document.getElementById("check");
const form = document.getElementById("book-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  addNewBook();
});

const TITLE_PATTERN = /^[\p{L}\p{N}][\p{L}\p{N}\s'".,:;!?&()\-]*$/u;
const AUTHOR_PATTERN = /^\p{L}[\p{L}\s.'-]*$/u;
const PAGES_PATTERN = /^[1-9]\d{0,4}$/;

function addNewBook() {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pagesText = pagesInput.value.trim();

  if (!title || !author || !pagesText) {
    alert("Please fill all fields!");
    return;
  }

  if (!TITLE_PATTERN.test(title)) {
    alert("Title can only contain letters, numbers and common punctuation.");
    return;
  }

  if (!AUTHOR_PATTERN.test(author) || !/\p{L}.*\p{L}/u.test(author)) {
    alert("Author should be a name made of letters, e.g. Daniel Defoe.");
    return;
  }

  if (!PAGES_PATTERN.test(pagesText)) {
    alert("Pages must be a whole number between 1 and 99999.");
    return;
  }

  const pages = Number(pagesText);
  const read = checkInput.checked;

  myLibrary.push(new Book(title, author, pages, read));
  form.reset();
  renderTable();
}

function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = read;
}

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
    cellTitle.textContent = book.title;
    let cellAuthor = row.insertCell();
    cellAuthor.textContent = book.author;
    let cellPages = row.insertCell();
    cellPages.textContent = book.pages;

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
    let deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-warning";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      alert(`You've deleted title: ${book.title}`);
      myLibrary = myLibrary.filter(function (item) {
        return item !== book;
      });
      renderTable();
    });
    cellDelete.appendChild(deleteBtn);
  });
}
