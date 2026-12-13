function Book(title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

const myLibrary = [
  new Book("Robinson Crusoe", "Daniel Defoe", 252, true),
  new Book("The Old Man and the Sea", "Ernest Hemingway", 127, true),
];

const bookForm = document.getElementById("book-form");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readInput = document.getElementById("check");
const bookList = document.getElementById("book-list");
const formError = document.getElementById("form-error");
const formFeedback = document.getElementById("form-feedback");

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = Number(pagesInput.value);

  if (!title || !author || !Number.isInteger(pages) || pages < 1) {
    titleInput.toggleAttribute("aria-invalid", !title);
    authorInput.toggleAttribute("aria-invalid", !author);
    pagesInput.toggleAttribute(
      "aria-invalid",
      !Number.isInteger(pages) || pages < 1
    );
    formError.textContent =
      "Please enter a title, author, and valid number of pages.";
    formFeedback.textContent = "";
    return;
  }

  [titleInput, authorInput, pagesInput].forEach((input) =>
    input.removeAttribute("aria-invalid")
  );
  myLibrary.push(new Book(title, author, pages, readInput.checked));
  bookForm.reset();
  formError.textContent = "";
  formFeedback.textContent = `${title} added to your library.`;
  render();
});

function render() {
  bookList.replaceChildren();

  myLibrary.forEach((book, index) => {
    const row = bookList.insertRow();
    row.insertCell().textContent = book.title;
    row.insertCell().textContent = book.author;
    row.insertCell().textContent = String(book.pages);

    const readCell = row.insertCell();
    const readStatus = document.createElement("span");
    readStatus.textContent = book.read ? "Yes" : "No";
    readCell.append(readStatus, " ");

    const readButton = document.createElement("button");
    readButton.className = "button button-secondary";
    readButton.type = "button";
    readButton.textContent = book.read ? "Mark unread" : "Mark read";
    readButton.setAttribute(
      "aria-label",
      `${book.read ? "Mark unread" : "Mark read"}: ${book.title}`
    );
    readButton.addEventListener("click", () => {
      book.read = !book.read;
      render();
    });
    readCell.append(readButton);

    const actionsCell = row.insertCell();
    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${book.title}`);
    deleteButton.addEventListener("click", () => {
      const deletedTitle = book.title;
      myLibrary.splice(index, 1);
      render();
      formError.textContent = "";
      formFeedback.textContent = `You've deleted title: ${deletedTitle}`;
    });
    actionsCell.append(deleteButton);
  });
}

render();
