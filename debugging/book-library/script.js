const MIN_PAGES = 1;
const MAX_PAGES = 40000;

const myLibrary = [];

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

function populateStorage() {
  if (myLibrary.length === 0) {
    const book1 = new Book("Robinson Crusoe", "Daniel Defoe", 252, true);
    const book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1, book2);
  }
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const checkInput = document.getElementById("check");
const submitBtn = document.getElementById("submit-book-btn");
const libraryBodyEl = document.getElementById("library-body");
const feedbackBannerEl = document.getElementById("feedback-banner");

function showFeedback(message, isError = false) {
  feedbackBannerEl.textContent = message;
  feedbackBannerEl.className = isError
    ? "alert alert-danger mt-3"
    : "alert alert-info mt-3";
}

function handleAddBook() {
  const cleanTitle = titleInput.value.trim();
  const cleanAuthor = authorInput.value.trim();
  const rawPages = pagesInput.value.trim();
  const pageCount = Number(rawPages);

  if (!cleanTitle || !cleanAuthor || !rawPages) {
    showFeedback("Please fill in title, author, and pages.", true);
    return;
  }

  if (
    !Number.isInteger(pageCount) ||
    pageCount < MIN_PAGES ||
    pageCount > MAX_PAGES
  ) {
    showFeedback(
      `Pages must be a whole number between ${MIN_PAGES} and ${MAX_PAGES}.`,
      true
    );
    return;
  }

  const book = new Book(cleanTitle, cleanAuthor, pageCount, checkInput.checked);
  myLibrary.push(book);

  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  checkInput.checked = false;

  render();
  showFeedback(`Added "${cleanTitle}".`);
}

function render() {
  libraryBodyEl.replaceChildren();

  for (let i = 0; i < myLibrary.length; i++) {
    const currentBook = myLibrary[i];
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = currentBook.title;

    const authorCell = document.createElement("td");
    authorCell.textContent = currentBook.author;

    const pagesCell = document.createElement("td");
    pagesCell.textContent = String(currentBook.pages);

    const wasReadCell = document.createElement("td");
    const changeBtn = document.createElement("button");
    changeBtn.type = "button";
    changeBtn.className = "btn btn-success";
    changeBtn.textContent = currentBook.isRead ? "Yes" : "No";
    changeBtn.addEventListener("click", () => {
      currentBook.isRead = !currentBook.isRead;
      render();
    });
    wasReadCell.append(changeBtn);

    const deleteCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-warning";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      const [removedBook] = myLibrary.splice(i, 1);
      render();
      if (removedBook) {
        showFeedback(`You've deleted title: ${removedBook.title}`);
      }
    });
    deleteCell.append(deleteBtn);

    row.append(titleCell, authorCell, pagesCell, wasReadCell, deleteCell);
    libraryBodyEl.append(row);
  }
}

submitBtn.addEventListener("click", handleAddBook);

window.addEventListener("load", () => {
  populateStorage();
  render();
});
