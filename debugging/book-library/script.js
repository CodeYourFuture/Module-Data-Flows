const myLibrary = [];

let title;
let author;
let pages;
let check;
let bookForm;

function startup() {
  title = document.getElementById("title");
  author = document.getElementById("author");
  pages = document.getElementById("pages");
  check = document.getElementById("check");
  bookForm = document.getElementById("bookForm");

  bookForm.addEventListener("submit", submit);
  populateStorage();
  render();
}

window.addEventListener("load", startup);

function populateStorage() {
  if (myLibrary.length == 0) {
    const book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
    const book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      127,
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
  }
}

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
function submit(event) {
  event.preventDefault();
  const pageCount = Number(pages.value);
  if (title.value == "" || author.value == "" || pages.value == "") {
    alert("Please fill all fields!");
    return false;
  } else if (pageCount === 0) {
    alert("Pages can't be 0!");
    return false;
  } else if (!/^[0-9]+$/.test(pages.value)) {
    alert("Please enter numbers only!");
    return false;
  } else {
    const book = new Book(
      title.value,
      author.value,
      Number(pages.value),
      check.checked
    );
    myLibrary.push(book);
    render();
    bookForm.reset();
  }
}

function Book(title, author, pages, check) {
  this.title = title.trim();
  this.author = author.trim();
  this.pages = pages;
  this.check = check;
}

function render() {
  const table = document.getElementById("display");
  const tableBody = table.querySelector("tbody");
  tableBody.innerHTML = "";

  //insert updated row and cells
  const length = myLibrary.length;
  for (let i = 0; i < length; i++) {
    const row = tableBody.insertRow();
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);
    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    //add and wait for action for read/unread button
    const changeButton = document.createElement("button");
    changeButton.className = "btn btn-success";
    wasReadCell.appendChild(changeButton);
    const readStatus = myLibrary[i].check ? "Yes" : "No";
    changeButton.innerText = readStatus;

    changeButton.addEventListener("click", function () {
      myLibrary[i].check = !myLibrary[i].check;
      render();
    });

    //add delete button to every row and render again
    const deleteButton = document.createElement("button");
    deleteCell.appendChild(deleteButton);
    deleteButton.className = "btn btn-warning";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      const deletedTitle = myLibrary[i].title;
      myLibrary.splice(i, 1);
      render();

      document.getElementById("deleteMessage").textContent =
        `${deletedTitle} has been deleted.`;
    });
  }
}
