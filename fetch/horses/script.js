const url = "http://localhost:3000/api/horses/random";

const message = document.getElementById("message");
const imageEl = document.getElementById("horse-image");
const nameBox = document.getElementById("name");
const detailsBox = document.getElementById("details");
const button = document.getElementById("new-btn");

async function getRandomHorse() {
  message.textContent = "Loading horse...";
  button.disabled = true;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    nameBox.textContent = data.emoji;
    detailsBox.textContent =
      `Breed: ${data.breed} · Color: ${data.color} · HandsHeight: ${data.heightHands} hh · ` +
      `Age: ${data.age} years old · Temperament: ${data.temperament}`;

    if (data.image) {
      imageEl.src = data.image;
      imageEl.alt = `A horse called ${data.name}`;
    } else {
      imageEl.removeAttribute("src");
    }

    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent =
      "Couldn't load a horse. Is the API running on port 3000?";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getRandomHorse);
getRandomHorse();
