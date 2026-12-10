const myLibrary = [];

window.addEventListener("load", function (e) {
  populateStorage();
  render();
});

function populateStorage() {
  if (myLibrary.length === 0) {
    let book1 = new Book("Robison Crusoe", "Daniel Defoe", 252, true);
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

const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const pagesInput = document.getElementById("pages");
const checkInput = document.getElementById("check");

//check the right input from forms and if its ok -> add the new book (object in array)
//via Book function and start render function
function submit() {
  const processedTitle = titleInput.value.trim();
  const processedAuthor = authorInput.value.trim();
  const processedPages = Number(pagesInput.value);
  const maxPages = 40000;
  if (processedTitle === "" || processedAuthor === "") {
    alert("Please fill all fields!");
    return false;
  } else if (
    processedPages < 1 ||
    !Number.isInteger(processedPages) ||
    processedPages > maxPages
  ) {
    alert("Please enter a valid number for pages");
    return false;
  } else {
    const book = new Book(
      processedTitle,
      processedAuthor,
      processedPages,
      checkInput.checked
    );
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
  const tableBody = document.querySelector("#display tbody");
  //delete old table
  tableBody.replaceChildren();
  //insert updated row and cells
  const length = myLibrary.length;
  for (let i = 0; i < length; i++) {
    const row = tableBody.insertRow(i);
    const titleCell = row.insertCell(0);
    const authorCell = row.insertCell(1);
    const pagesCell = row.insertCell(2);
    const wasReadCell = row.insertCell(3);
    const deleteCell = row.insertCell(4);
    titleCell.textContent = myLibrary[i].title;
    authorCell.textContent = myLibrary[i].author;
    pagesCell.textContent = myLibrary[i].pages;

    //add and wait for action for read/unread button
    let toggleReadButton = document.createElement("button");
    toggleReadButton.className = "btn btn-success";
    wasReadCell.appendChild(toggleReadButton);

    toggleReadButton.innerText = myLibrary[i].check ? "Yes" : "No";

    toggleReadButton.addEventListener("click", function () {
      myLibrary[i].check = !myLibrary[i].check;
      render();
    });

    //add delete button to every row and render again
    let deleteButton = document.createElement("button");
    deleteCell.appendChild(deleteButton);
    deleteButton.className = "btn btn-warning";
    deleteButton.innerHTML = "Delete";
    deleteButton.addEventListener("click", function () {
      const titleToDelete = myLibrary[i].title;
      const timeToDisplayMessage = 5000;
      myLibrary.splice(i, 1);
      render();
      const deleteMessage = document.createElement("div");
      deleteMessage.className = "alert alert-success";
      deleteMessage.textContent = (`You've deleted title: ${titleToDelete}`);
      document.body.insertBefore(
        deleteMessage,
        document.querySelector("#display")
      );
      setTimeout( () => deleteMessage.remove(), timeToDisplayMessage);
    });
  }
}

// const bookForm = document.getElementById("book-form");
// bookForm.addEventListener("submit", function (e) {
//   e.preventDefault();
//   submit();
// });
