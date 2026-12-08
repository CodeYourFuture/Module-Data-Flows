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
