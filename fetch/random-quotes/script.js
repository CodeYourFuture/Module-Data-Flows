const url = "https://dummyjson.com/quotes/random";

const message = document.getElementById("message");
const quoteBox = document.getElementById("quote");
const authorBox = document.getElementById("author");
const button = document.getElementById("new-btn");

async function getRandomQuote() {
  message.textContent = "Loading quote...";
  button.disabled = true;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    quoteBox.textContent = `"${data.quote}"`;
    authorBox.textContent = `- ${data.author}`;
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load a quote. Try again later.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getRandomQuote);
getRandomQuote();
