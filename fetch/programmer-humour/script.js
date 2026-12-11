const url = "https://xkcd.com/info.0.json";

async function getComic() {
  const response = await fetch(url);
  const data = await response.json();

  console.log(data);
}

getComic();
