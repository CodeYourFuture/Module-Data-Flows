const url = "https://www.thecocktaildb.com/api/json/v1/1/random.php";

const message = document.getElementById("message");
const imageEl = document.getElementById("drink-image");
const nameBox = document.getElementById("name");
const categoryBox = document.getElementById("category");
const instructionBox = document.getElementById("instructions");
const button = document.getElementById("new-btn");

async function getRandomCocktail() {
  message.textContent = "Loading cocktail...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    if (!data.drinks || data.drinks.length === 0) {
      throw new Error("The API returned no drinks.");
    }

    const drink = data.drinks[0];

    imageEl.src = drink.strDrinkThumb;
    imageEl.alt = drink.strDrink;
    nameBox.textContent = drink.strDrink;
    categoryBox.textContent = `${drink.strCategory} · ${drink.strAlcoholic}`;
    instructionBox.textContent = drink.strInstructions;
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load a cocktail. Try again later.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", getRandomCocktail);
getRandomCocktail();