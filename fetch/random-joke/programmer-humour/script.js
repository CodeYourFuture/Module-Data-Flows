const url = "https://v2.jokeapi.dev/joke/Programming?type=twopart";
const message = document.getElementById("message");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const autoLoadCheckbox = document.getElementById("auto-load");

const jokes = [];
let currentJokeIndex = -1;
let autoLoadTimer;
let isLoading = false;

async function fetchJoke() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();

    if (data.error) {
      throw new Error(data.message || "The joke API returned an error.");
    }

    return `${data.setup} ${data.delivery}`;
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load a joke. Try again later.";
    return null;
  }
}

function updateNavigation() {
  previousButton.disabled = currentJokeIndex <= 0;
  nextButton.disabled = currentJokeIndex >= jokes.length - 1 && isLoading;
}

async function loadNewJoke() {
  if (isLoading) {
    return;
  }

  isLoading = true;
  updateNavigation();

  const joke = await fetchJoke();
  if (joke) {
    jokes.push(joke);
    currentJokeIndex = jokes.length - 1;
    message.textContent = joke;
  }

  isLoading = false;
  updateNavigation();
}

function showPreviousJoke() {
  if (currentJokeIndex > 0) {
    currentJokeIndex -= 1;
    message.textContent = jokes[currentJokeIndex];
    updateNavigation();
  }
}

function showNextJoke() {
  if (currentJokeIndex < jokes.length - 1) {
    currentJokeIndex += 1;
    message.textContent = jokes[currentJokeIndex];
    updateNavigation();
  } else {
    loadNewJoke();
  }
}

function updateAutoLoad() {
  clearInterval(autoLoadTimer);
  if (autoLoadCheckbox.checked) {
    autoLoadTimer = setInterval(loadNewJoke, 5000);
  }
}

previousButton.addEventListener("click", showPreviousJoke);
nextButton.addEventListener("click", showNextJoke);
autoLoadCheckbox.addEventListener("change", updateAutoLoad);

updateAutoLoad();
loadNewJoke();