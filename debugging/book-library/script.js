const myLibrary = [];

function Book(title, author, pages, wasRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.wasRead = wasRead;
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readInput = document.getElementById("check");
const message = document.getElementById("message");
const bookList = document.getElementById("book-list");
const form = document.getElementById("book-form");

let messageTimeout;

function showMessage(text) {
  message.textContent = text;

  clearTimeout(messageTimeout);
  messageTimeout = setTimeout(() => {
    message.textContent = "";
  }, 3000);
}

function addDefaultBooks() {
  if (myLibrary.length === 0) {
    myLibrary.push(new Book("Robinson Crusoe", "Daniel Defoe", 252, true));
    myLibrary.push(
      new Book("The Old Man and the Sea", "Ernest Hemingway", 127, true)
    );
  }
}

function addBook(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const pages = Number(pagesInput.value);

  if (!title || !author || !pagesInput.value) {
    alert("Please fill all fields!");
    return;
  }
  if (!Number.isInteger(pages) || pages <= 0) {
    alert("Pages must be a valid number!");
    return;
  }

  myLibrary.push(new Book(title, author, pages, readInput.checked));

  showMessage(`You've added title: ${title}`);
  form.reset();

  render();
}

function render() {
  bookList.innerHTML = "";

  for (let i = 0; i < myLibrary.length; i++) {
    const row = bookList.insertRow();

    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);

    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    const readButton = document.createElement("button");

    readButton.className = myLibrary[i].wasRead
      ? "btn btn-success"
      : "btn btn-secondary";
    readButton.textContent = myLibrary[i].wasRead ? "Yes" : "No";

    wasReadCell.appendChild(readButton);

    readButton.addEventListener("click", function () {
      myLibrary[i].wasRead = !myLibrary[i].wasRead;
      render();
    });

    //add delete button to every row and render again
    const deleteButton = document.createElement("button");

    deleteButton.className = "btn btn-danger";
    deleteButton.textContent = "Delete";

    deleteCell.appendChild(deleteButton);

    deleteButton.addEventListener("click", function () {
      const deleteTitle = myLibrary[i].title;

      myLibrary.splice(i, 1);
      render();
      showMessage(`You've deleted title: ${deleteTitle}`);
    });
  }
}

function init() {
  addDefaultBooks();
  render();
  form.addEventListener("submit", addBook);
}

window.addEventListener("load", init);
//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
