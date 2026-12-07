const myLibrary = [];

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function setup() {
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

    render();
  }
}
const formSubmit = document.getElementById("form-submit");
formSubmit.addEventListener("submit", submit);

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function

function submit(event) {
  event.preventDefault();
  const titleInput = document.getElementById("title").value.trim();
  const authorInput = document.getElementById("author").value.trim();
  const numberOfPages = Number(document.getElementById("pages").value.trim());
  const readCheck = document.getElementById("check");

  if (titleInput === "" || authorInput === "") {
    alert("Please fill all fields!");
    return false;
  }
  if (!Number.isInteger(numberOfPages) || numberOfPages < 0) {
    alert("please enter a valid page Count");
    return false;
  } else {
    let book = new Book(
      titleInput,
      authorInput,
      numberOfPages,
      readCheck.checked
    );
    myLibrary.push(book);
    render();
    formSubmit.reset();
  }
}

function render() {
  const tbody = document.querySelector("#display tbody");
  if (tbody) {
    tbody.innerHTML = "";
  }
  //insert updated row and cells
  const length = myLibrary.length;
  for (let i = 0; i < length; i++) {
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
    const changeButton = document.createElement("button");

    changeButton.className = "btn btn-success";
    wasReadCell.appendChild(changeButton);

    changeButton.textContent = myLibrary[i].check == false ? "No" : "Yes";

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
      const deletRow = myLibrary[i];
      myLibrary.splice(i, 1);

      setTimeout(() => {
        alert(`You've deleted title: ${deletRow.title}`);
      }, 500);
      render();
    });
  }
}
window.addEventListener("load", setup);
