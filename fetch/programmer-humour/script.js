const url = "https://xkcd.now.sh/?comic=latest";

async function getComic() {
  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    const comicImage = document.getElementById("comic-image");

    comicImage.src = data.img;
    comicImage.alt = data.alt;
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}

getComic();
