let myLibrary = [];

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const checkInput = document.getElementById("check");
const bookForm = document.getElementById("bookForm");

window.addEventListener("load", function () {
  populateStorage();
});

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
    render();
  }
}

bookForm.addEventListener("submit", function (event) {
  event.preventDefault();
  submit(event);
});

function submit(event) {
  if (
    titleInput.value.trim() === "" ||
    authorInput.value.trim() === "" ||
    pagesInput.value === ""
  ) {
    alert("Please fill all fields!");
    return;
  }

  const book = new Book(
    titleInput.value.trim(),
    authorInput.value.trim(),
    Number(pagesInput.value),
    checkInput.checked
  );

  myLibrary.push(book);

  render();

  event.target.reset();
}

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function render() {
  const table = document.getElementById("display");

  // Delete old rows, keeping the table header
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  for (let i = 0; i < myLibrary.length; i++) {
    const row = table.insertRow(-1);

    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);

    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    const changeBut = document.createElement("button");

    changeBut.className = "btn btn-dark";
    changeBut.textContent = myLibrary[i].check ? "Yes" : "No";
    changeBut.type = "button";

    wasReadCell.appendChild(changeBut);

    changeBut.addEventListener("click", function () {
      myLibrary[i].check = !myLibrary[i].check;
      render();
    });

    const delButton = document.createElement("button");

    delButton.className = "btn btn-warning";
    delButton.textContent = "Delete";
    delButton.type = "button";

    deleteCell.appendChild(delButton);

    delButton.addEventListener("click", function () {
      const deletedTitle = myLibrary[i].title;

      myLibrary.splice(i, 1);

      render();

      alert(`You've deleted title: ${deletedTitle}`);
    });
  }
}
