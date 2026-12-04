const url = "https://api.adviceslip.com/advice";

const message = document.getElementById("message");
const textBox = document.getElementById("text");
const button = document.getElementById("new-btn");

async function getAdvice() {
  message.textContent = "Loading advice...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    if (!data.slip) {
      throw new Error("The API didn't return any advice.");
    }

    textBox.textContent = data.slip.advice;
    message.textContent = data.title || "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load the comic. Try again later.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getAdvice);
getAdvice();
