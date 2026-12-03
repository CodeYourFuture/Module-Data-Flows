const url = "https://dog.ceo/api/breeds/image/random";

async function getRandomDog() {
  const message = document.getElementById("message");
  const image = document.getElementById("dog");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    image.src = data.message;
    image.alt = "A random dog";
    message.textContent = "Here's a dog";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load the comic. Try again later.";
  }
}

getRandomDog();