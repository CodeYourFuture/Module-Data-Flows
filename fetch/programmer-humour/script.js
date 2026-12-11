async function getLatestComic() {
  const status = document.querySelector("#status");
  const comicContainer = document.querySelector("#comic-container");

  try {
    const response = await fetch("https://xkcd.now.sh/?comic=latest");

    // fetch does not treat HTTP error responses as errors automatically.
    if (!response.ok) {
      throw new Error(`The request failed: ${response.status}`);
    }

    const comicData = await response.json();

    // Show the received data in the browser's developer console.
    console.log(comicData);

    if (!comicData.img) {
      throw new Error("The response did not include a comic image.");
    }

    const image = document.createElement("img");
    image.src = comicData.img;
    image.alt = comicData.title || "Latest XKCD comic";

    comicContainer.appendChild(image);
    status.textContent = comicData.title || "Here is the latest comic!";
  } catch (error) {
    console.error("Could not load the comic:", error);
    status.textContent =
      "Sorry, the comic could not be loaded. Please try again.";
  }
}

getLatestComic();
