const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readCheckbox = document.getElementById("check");
const bookFormE1 = document.getElementById("book-form");
const bookListE1 = document.getElementById("book-list");
const messageE1 = document.getElementById("message");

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
  messageE1.textContent = text;
  messageE1.hidden = false;

  clearTimeout(messageTimeoutId);
  messageTimeoutId = setTimeout(() => {
    messageE1.hidden = true;
  }, 3000);
}

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
function submit() {
  if (title.value == "" || author.value == "" || pages.value == "") {
    alert("Please fill all fields!");
    return false;
  } else {
    let book = new Book(title.value, author.value, pages.value, check.checked);
    myLibrary.push(book);
    render();
    title.value = "";
    author.value = "";
    pages.value = "";
    check.checked = false;
  }
}

function render() {
  bookListE1.replaceChildren();

  myLibrary.forEach((book, index) => {
    const rowE1 = bookListE1.insertRow();
    rowE1.insertCell().textContent = book.title;
    rowE1.insertCell().textContent = book.author;
    rowE1.insertCell().textContent = book.pages;

    const readCell = rowE1.insertCell();
    const deleteCell = rowE1.insertCell();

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
