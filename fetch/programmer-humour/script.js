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