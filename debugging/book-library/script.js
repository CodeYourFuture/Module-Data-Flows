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

  const pages = Number(pagesText);

  if (!Number.isInteger(pages) || pages < 1 || pages > 9999) {
    alert("Pages must be a whole number between 1 and 9999");
    return;
  }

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
  const tBody = document.getElementById("book-table-body");
  tBody.replaceChildren();

  myLibrary.forEach(function (book) {
    const row = tBody.insertRow();
    const cellTitle = row.insertCell();
    cellTitle.textContent = book.title;
    const cellAuthor = row.insertCell();
    cellAuthor.textContent = book.author;
    const cellPages = row.insertCell();
    cellPages.textContent = book.pages;

    const cellCheck = row.insertCell();
    const readBtn = document.createElement("button");
    readBtn.className = "btn btn-success";
    readBtn.textContent = book.check ? "Yes" : "No";
    readBtn.addEventListener("click", function () {
      book.check = !book.check;
      renderTable();
    });
    cellCheck.appendChild(readBtn);

    const cellDelete = row.insertCell();
    const deleteBtn = document.createElement("button");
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
