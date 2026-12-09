const XKCD_LATEST_URL = "https://xkcd.now.sh/?comic=latest";

const statusEl = document.getElementById("status-message");
const comicContainerEl = document.getElementById("comic-container");
const comicTitleEl = document.getElementById("comic-title");
const comicImgEl = document.getElementById("comic-img");
const comicAltEl = document.getElementById("comic-alt");

async function loadLatestComic() {
  try {
    const response = await fetch(XKCD_LATEST_URL);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const comic = await response.json();
    console.log(comic);

    comicTitleEl.textContent = comic.safe_title || comic.title;
    comicImgEl.src = comic.img;
    comicImgEl.alt = comic.alt || comic.safe_title || "XKCD comic";
    comicAltEl.textContent = comic.alt;

    statusEl.hidden = true;
    comicContainerEl.hidden = false;
  } catch (error) {
    console.error("Failed to fetch XKCD comic:", error);
    statusEl.textContent =
      "Sorry, could not load the comic right now. Please try again later.";
  }
}

loadLatestComic();
