const myLibrary = [];

function init() {
  populateStorage();
  render();

  bookForm.addEventListener("submit", function (event) {
    event.preventDefault();
    handleBookSubmit();
  });
}
window.addEventListener("load", init);

function populateStorage() {
  if (myLibrary.length === 0) {
    let book1 = new Book("Robinson Crusoe", "Daniel Defoe", 252, true);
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

const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const readCheckbox = document.getElementById("check");
const bookForm = document.getElementById("book-form");

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
function handleBookSubmit() {
  const pageNumber = Number(pages.value);
  if (
    title.value.trim() === "" ||
    author.value.trim() === "" ||
    pages.value === "" || //adding the author to be checked also
    !Number.isInteger(pageNumber) ||
    pageNumber < 1 ||
    pageNumber > 40000
  ) {
    alert("Please fill all fields!");
    return;
  } else {
    const book = new Book(
      title.value.trim(),
      author.value.trim(),
      pageNumber,
      readCheckbox.checked
    );
    myLibrary.push(book);
    render();
    bookForm.reset();
  }
}

function Book(title, author, pages, isRead) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

function render() {
  const table = document.getElementById("display");
  const tbody = table.querySelector("tbody");
  tbody.innerHTML = "";
  //insert updated row and cells
  for (let i = 0; i < myLibrary.length; i++) {
    const row = tbody.insertRow(-1);
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);
    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    //add and wait for action for read/unread button
    const changeBut = document.createElement("button");
    changeBut.className = "btn btn-success";
    changeBut.type = "button";
    wasReadCell.appendChild(changeBut);

    changeBut.textContent = myLibrary[i].isRead ? "Yes" : "No";

    changeBut.addEventListener("click", function () {
      myLibrary[i].isRead = !myLibrary[i].isRead;
      render();
    });

    //add delete button to every row and render again
    const delButton = document.createElement("button");
    delButton.type = "button";
    deleteCell.appendChild(delButton);
    delButton.className = "btn btn-warning";
    delButton.innerHTML = "Delete";

    delButton.addEventListener("click", function () {
      const deletedBook = myLibrary[i];
      myLibrary.splice(i, 1);
      render();
      alert(`You've deleted title: ${deletedBook.title}`);
    });
  }
}
