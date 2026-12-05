const comicImg = document.getElementById("comic");
const statusEl = document.getElementById("status");
const API_URL = "https://xkcd.now.sh/?comic=latest";

async function getLatestComic() {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data;
}

getLatestComic().then((data) => console.log(data));

function renderComic(data) {
  comicImg.src = data.img;
  comicImg.alt = data.alt || data.title || "xkcd comic";
}

async function getLatestComic() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

async function init() {
  statusEl.textContent = "Loading...";
  try {
    const data = await getLatestComic();
    console.log(data);
    renderComic(data);
    statusEl.textContent = "";
  } catch (error) {
    console.error(error);
    statusEl.textContent =
      "Sorry, the comic couldn't be loaded. Please try again later.";
  }
}

init();