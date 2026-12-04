const main = document.querySelector("main");

async function fetchComic() {
  try {
    const comicLink = "https://xkcd.now.sh/?comic=latest";
    const response = await fetch(comicLink);
    const comic = await response.json();

    const comicImage = document.createElement("img");
    comicImage.src = comic.img;
    comicImage.alt = comic.alt;
    main.appendChild(comicImage);

    console.log(comic);
  } catch (error) {
    console.error("Failed to fetch comic:", error);
  }
}

fetchComic();

