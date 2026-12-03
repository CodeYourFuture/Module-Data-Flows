const url = "https://v2.jokeapi.dev/joke/Programming?type=twopart";

async function getRandomJoke() {
  const message = document.getElementById("message");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    if (data.error) {
      throw new Error(data.message || "The joke API returned an error.");
    }

    message.textContent = `${data.setup} ${data.delivery}`;
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load a joke. Try again later.";
  }
}

getRandomJoke();