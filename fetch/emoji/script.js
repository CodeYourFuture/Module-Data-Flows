const url = "https://eemoji.com/api/v1/random";

const message = document.getElementById("message");
const emojiBox = document.getElementById("emoji");
const nameBox = document.getElementById("name");
const keyWordsBox = document.getElementById("keywords");
const button = document.getElementById("new-btn");

async function getRandomEmoji() {
  message.textContent = "Loading emoji...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (response.status === 429) {
      throw new Error("Too many requests. Wait a minute and try again.");
    }
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    emojiBox.textContent = data.emoji;
    nameBox.textContent = data.name;
    keyWordsBox.textContent = data.keywords.length
      ? "keywords: " + data.keywords.join(", ")
      : "";
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}
