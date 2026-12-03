const url = "https://api.emojisworld.fr/v1/random";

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

    const payload = await response.json();
    const data = Array.isArray(payload.results)
      ? payload.results[Math.floor(Math.random() * payload.results.length)]
      : payload;

    if (!data?.emoji) {
      throw new Error("The emoji service returned an unexpected response.");
    }

    emojiBox.textContent = data.emoji;
    nameBox.textContent = data.name || "Unknown emoji";

    const keywords = Array.isArray(data.keywords)
      ? data.keywords
      : [
          data.category?.name,
          data.sub_category?.name,
        ].filter(Boolean);

    keyWordsBox.textContent = keywords.length
      ? "keywords: " + keywords.join(", ")
      : "";
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getRandomEmoji);
getRandomEmoji();