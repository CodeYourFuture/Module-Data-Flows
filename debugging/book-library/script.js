const myLibrary = [];

window.addEventListener("load", populateStorage);

function populateStorage() {
  if (myLibrary.length == 0) {
    const book1 = new Book("Robison Crusoe", "Daniel Defoe", "252", true);
    const book2 = new Book(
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
    pagesInput.value.trim() == ""
    //readCheck.value === "false"
  ) {
    alert("Please fill all fields!");
    return false;
  }
  if (
    pagesInput.value.trim() <= 0 ||
    pagesInput.value.trim().includes("e") ||
    pagesInput.value.trim().includes("E") ||
    pagesInput.value.trim().includes(".")
  ) {
    alert("please enter avalid page count!");
    return false;
  } else {
    let book = new Book(
      titleInput.value.trim(),
      authorInput.value.trim(),
      pagesInput.value.trim(),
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
  const table = document.getElementById("display");
  const tbody = table.querySelector("tbody");
  if (tbody) {
    tbody.innerHTML = "";
  }
  console.log(document.querySelector("thead"));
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

    changeButton.innerText = myLibrary[i].check == false ? "NO" : "Yes";

    changeButton.addEventListener("click", function () {
      myLibrary[i].check = !myLibrary[i].check;
      render();
    });

    //add delete button to every row and render again

    const deleteButton = document.createElement("button");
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
