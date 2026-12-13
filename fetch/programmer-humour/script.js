const comicTitle = document.getElementById("comic-title");
const comicStatus = document.getElementById("comic-status");
const comicImage = document.getElementById("comic-image");

function isComicResponse(comic) {
  return (
    comic !== null &&
    typeof comic === "object" &&
    typeof comic.title === "string" &&
    comic.title.trim() !== "" &&
    typeof comic.img === "string" &&
    comic.img.trim() !== "" &&
    typeof comic.alt === "string"
  );
}

async function fetchLatestComic() {
  comicStatus.textContent = "Loading latest comic...";
  comicImage.hidden = true;

  let comic;
  try {
    const response = await fetch("https://xkcd.now.sh/?comic=latest");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    comic = await response.json();
    if (!isComicResponse(comic)) {
      throw new Error("The API response is missing comic details.");
    }
  } catch (error) {
    console.error("Could not load the latest comic:", error);
    comicStatus.textContent =
      "The latest comic could not be loaded. Please try again later.";
    return;
  }

  console.log(comic);
  comicTitle.textContent = comic.title;
  comicImage.alt = comic.alt;
  comicStatus.textContent = "Loading comic image...";

  comicImage.addEventListener(
    "load",
    () => {
      comicStatus.textContent = "Comic loaded.";
    },
    { once: true }
  );
  comicImage.addEventListener(
    "error",
    () => {
      comicImage.hidden = true;
      comicStatus.textContent = "The comic image could not be loaded.";
      console.error("Could not load comic image:", comic.img);
    },
    { once: true }
  );

  comicImage.src = comic.img;
  comicImage.hidden = false;
  return comic;
}

fetchLatestComic();
