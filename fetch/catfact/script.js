const url = "https://catfact.ninja/fact";

const message = document.getElementById("message");
const textBox = document.getElementById("text");
const button = document.getElementById("new-btn");

async function getCatFact() {
  message.textContent = "Loading cat fact...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    textBox.textContent = `🐱 ${data.fact}`;
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load the comic. Try again later.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getCatFact);
getCatFact();
