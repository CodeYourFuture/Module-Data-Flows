const myLibrary = [];

window.addEventListener("load", function () {
  populateStorage();
  render();
});

function populateStorage() {
  if (myLibrary.length === 0) {
    myLibrary.push(new Book("Robison Crusoe", "Daniel Defoe", 252, true));
    myLibrary.push(
      new Book("The Old Man and the Sea", "Ernest Hemingway", 127, true)
    );
  }
}

const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const check = document.getElementById("check");
const bookForm = document.getElementById("book-form");

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addBook();
});

function addBook() {
  const titleValue = title.value.trim();
  const authorValue = author.value.trim();
  const pageCount = Number(pages.value);

  if (titleValue === "" || authorValue === "" || pages.value.trim() === "") {
    alert("Please fill all fields!");
    return false;
  }

  if (!Number.isInteger(pageCount) || pageCount <= 0) {
    alert("Pages must be a positive whole number!");
    return false;
  }

  myLibrary.push(new Book(titleValue, authorValue, pageCount, check.checked));
  render();
  bookForm.reset();
  return true;
}

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function render() {
  const table = document.getElementById("display");
  if (!table) {
    return;
  }

  const tableBody = table.tBodies[0];
  tableBody.replaceChildren();

  myLibrary.forEach(function (book) {
    const row = tableBody.insertRow();
    const titleCell = row.insertCell();
    const authorCell = row.insertCell();
    const pagesCell = row.insertCell();
    const wasReadCell = row.insertCell();
    const deleteCell = row.insertCell();

    titleCell.textContent = book.title;
    authorCell.textContent = book.author;
    pagesCell.textContent = book.pages;

    const changeButton = document.createElement("button");
    changeButton.type = "button";
    changeButton.className = "btn btn-success";
    changeButton.textContent = book.check ? "Yes" : "No";
    changeButton.addEventListener("click", function () {
      book.check = !book.check;
      render();
    });
    wasReadCell.appendChild(changeButton);

    const delButton = document.createElement("button");
    delButton.type = "button";
    delButton.className = "btn btn-warning";
    delButton.textContent = "Delete";
    deleteCell.appendChild(delButton);
    delButton.addEventListener("click", function () {
      const bookIndex = myLibrary.indexOf(book);
      if (bookIndex === -1) {
        return;
      }

      myLibrary.splice(bookIndex, 1);
      render();
      alert(`You've deleted title: ${book.title}`);
    });
  });
}
