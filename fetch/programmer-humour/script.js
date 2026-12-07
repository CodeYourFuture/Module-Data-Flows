const COMIC_API_URL = "https://xkcd.now.sh/?comic=latest";

async function fetchLatestComic() {
  const serverResponse = await fetch(COMIC_API_URL);
  if (!serverResponse.ok) {
    throw new Error("Server said: " + serverResponse.status);
  }
  return serverResponse.json();
}

function renderComic(comicData, comicContainer) {
  const comicHeading = document.createElement("h2");
  comicHeading.textContent = comicData.num + ": " + comicData.title;

  const comicImage = document.createElement("img");
  comicImage.src = comicData.img;
  comicImage.alt = comicImage.title;
  comicImage.title = comicData.alt;

  comicContainer.replaceChildren(comicHeading, comicImage);
}

async function displayLatestComic() {
  const comicContainer = document.getElementById("comic");

  try {
    const comicData = await fetchLatestComic();
    console.log(comicData);
    renderComic(comicData, comicContainer);
  } catch (fetchError) {
    console.error(fetchError);
    comicContainer.textContent = "Could not load comic: " + fetchError.message;
    comicContainer.classList.add("error");
  }
}
displayLatestComic();
