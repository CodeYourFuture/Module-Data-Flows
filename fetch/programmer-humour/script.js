const url = "https://xkcd.now.sh/?comic=latest";

async function getComic() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch comic");
    }
    const data = await response.json();

    console.log(data);

    const comicImage = document.getElementById("comic-image");

    comicImage.src = data.img;
    comicImage.alt = data.alt;

    const comicTitle = document.getElementById("comic-title");
    const comicDescription = document.getElementById("comic-description");

    comicTitle.textContent = data.title;
    comicDescription.textContent = data.alt;
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}

getComic();
