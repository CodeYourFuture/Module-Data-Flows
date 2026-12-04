const url = "https://www.thecocktaildb.com/api/json/v1/1/random.php";

const message = document.getElementById("message");
const imageEl = document.getElementById("drink-image");
const nameBox = document.getElementById("name");
const categoryBox = document.getElementById("category");
const instructionBox = document.getElementById("instructions");
const button = document.getElementById;

async function getRandomCocktail() {
  message.textContent = "Loading cocktail...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load a cocktail. Try again later.";
  } finally {
    button.disabled = false;
  }
}
