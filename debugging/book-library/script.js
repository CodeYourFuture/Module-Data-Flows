const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readCheckbox = document.getElementById("check");
const bookFormEl = document.getElementById("book-form");
const bookListEl = document.getElementById("book-list");
const messageEl = document.getElementById("message");

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

const myLibrary = [
  new Book("Robinson Crusoe", "Daniel Defoe", "252", true),
  new Book("The Old Man and the Sea", "Ernest Hemingway", "127", true),
];

let messageTimeoutId;

function showMessage(text) {
  messageEl.textContent = text;
  messageEl.hidden = false;

  clearTimeout(messageTimeoutId);
  messageTimeoutId = setTimeout(() => {
    messageEl.hidden = true;
  }, 3000);
}

function render() {
  bookListEl.replaceChildren();

  myLibrary.forEach((book, index) => {
    const rowEl = bookListEl.insertRow();
    rowEl.insertCell().textContent = book.title;
    rowEl.insertCell().textContent = book.author;
    rowEl.insertCell().textContent = book.pages;

    const readCell = rowEl.insertCell();
    const deleteCell = rowEl.insertCell();

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "btn btn-success";
    readBtn.textContent = book.check ? "Yes" : "No";
    readBtn.addEventListener("click", () => {
      book.check = !book.check;
      render();
    });
    readCell.appendChild(readBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-warning";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      myLibrary.splice(index, 1);
      render();
      showMessage(`You've deleted title: ${book.title}`);
    });
    deleteCell.appendChild(deleteBtn);
  });
}

bookFormEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = Number(pagesInput.value);

  if (title === "" || author === "" || !Number.isInteger(pages) || pages < 1) {
    alert("Please fill all fields with valid values!");
    return;
  }

  myLibrary.push(new Book(title, author, pages, readCheckbox.checked));
  render();
  showMessage(`You've added title: ${title}`);
  bookFormEl.reset();
});

render();
