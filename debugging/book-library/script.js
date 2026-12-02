let myLibrary = [];

window.addEventListener("load", populateStorage);

function populateStorage() {
  if (myLibrary.length == 0) {
    let book1 = new Book("Robison Crusoe", "Daniel Defoe", "252", true);
    let book2 = new Book(
      "The Old Man and the Sea",
      "Ernest Hemingway",
      "127",
      true
    );
    myLibrary.push(book1);
    myLibrary.push(book2);
    render();
  }
}

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const readCheck = document.getElementById("check");
const submitBtn = document.getElementById("submit");
//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
submitBtn.addEventListener("click", submit);

function submit() {
  if (
    titleInput.value.trim() == "" ||
    authorInput.value.trim() == "" ||
    pagesInput.value == "" ||
    readCheck.value == "false"
  ) {
    alert("Please fill all fields!");
    return false;
  }
  if (pagesInput.value <= 0) {
    alert("please enter avalid page count!");
    return false;
  } else {
    let book = new Book(
      titleInput.value,
      authorInput.value,
      pagesInput.value,
      readCheck.checked
    );
    console.log(titleInput.value);
    myLibrary.push(book);
    render();
  }
}

function Book(title, author, pages, check) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.check = check;
}

function render() {
  let table = document.getElementById("display");
  let rowsNumber = table.rows.length;
  //delete old table
  for (let n = rowsNumber - 1; n > 0; n--) {
    table.deleteRow(n);
  }
  //insert updated row and cells
  let length = myLibrary.length;
  for (let i = 0; i < length; i++) {
    let row = table.insertRow(1);
    let titleCell = row.insertCell(0);
    let authorCell = row.insertCell(1);
    let pagesCell = row.insertCell(2);
    let wasReadCell = row.insertCell(3);
    let deleteCell = row.insertCell(4);
    titleCell.innerHTML = myLibrary[i].title;
    authorCell.innerHTML = myLibrary[i].author;
    pagesCell.innerHTML = myLibrary[i].pages;

    //add and wait for action for read/unread button
    let changeButton = document.createElement("button");

    changeButton.className = "btn btn-success";
    wasReadCell.appendChild(changeButton);

    changeButton.innerText = myLibrary[i].check == false ? "NO" : "Yes";

    changeButton.addEventListener("click", function () {
      myLibrary[i].check = !myLibrary[i].check;
      render();
    });

    //add delete button to every row and render again

    let deleteButton = document.createElement("button");
    deleteCell.appendChild(deleteButton);

    deleteButton.className = "btn btn-warning";
    deleteButton.innerHTML = "Delete";
    deleteButton.addEventListener("click", function () {
      alert(`You've deleted title: ${myLibrary[i].title}`);
      myLibrary.splice(i, 1);
      render();
    });
  }
}
