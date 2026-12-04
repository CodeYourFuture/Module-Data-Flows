const myLibrary = [];

const bookFormEl = document.getElementById("book-form");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readCheckbox = document.getElementById("read");
const bookListEl = document.getElementById("book-list");
const messageEl = document.getElementById("message");

let messageTimeoutId;

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages; // always a number
  this.isRead = isRead;
}

// Non-blocking message (replaces window.alert). Shown only after the action is done.
function showMessage(text, type = "success") {
  clearTimeout(messageTimeoutId);
  const alertEl = document.createElement("div");
  alertEl.className = `alert alert-${type}`;
  alertEl.textContent = text;
  messageEl.replaceChildren(alertEl);
  messageTimeoutId = setTimeout(() => messageEl.replaceChildren(), 4000);
}

// The browser already enforces `required`, `min` and `pattern` on submit.
// This still preprocesses the values: trim, convert to a number, and re-check.
function handleSubmit(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = Number(pagesInput.value);

  if (!title || !author || !Number.isInteger(pages) || pages < 1) {
    showMessage(
      "Please enter a title, an author and a whole number of pages.",
      "danger"
    );
    return;
  }

  myLibrary.push(new Book(title, author, pages, readCheckbox.checked));
  render();
  bookFormEl.reset();
  showMessage(`Added "${title}".`);
}

function render() {
  // Clear all rows in one operation
  bookListEl.replaceChildren();

  myLibrary.forEach((book, index) => {
    const rowEl = bookListEl.insertRow();
    rowEl.insertCell().textContent = book.title;
    rowEl.insertCell().textContent = book.author;
    rowEl.insertCell().textContent = book.pages;

    const toggleReadBtn = document.createElement("button");
    toggleReadBtn.type = "button";
    toggleReadBtn.className = "btn btn-success";
    toggleReadBtn.textContent = book.isRead ? "Yes" : "No";
    toggleReadBtn.addEventListener("click", () => {
      book.isRead = !book.isRead;
      render();
    });
    rowEl.insertCell().appendChild(toggleReadBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-warning";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      myLibrary.splice(index, 1);
      render();
      showMessage(`You've deleted title: ${book.title}`);
    });
    rowEl.insertCell().appendChild(deleteBtn);
  });
}

bookFormEl.addEventListener("submit", handleSubmit);

// Starter books. A module script is deferred, so the DOM is ready here.
myLibrary.push(new Book("Robinson Crusoe", "Daniel Defoe", 252, true));
myLibrary.push(
  new Book("The Old Man and the Sea", "Ernest Hemingway", 127, true)
);
render();
