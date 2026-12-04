const url = "https://xkcd.now.sh/?comic=latest";

async function getLatestComic() {
  const message = document.getElementById("message");
  const image = document.getElementById("comic");

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    image.src = data.img;
    image.alt = data.alt || data.title || "xkcd comic";
    message.textContent = data.title || "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load the comic. Try again later.";
  }
}

getLatestComic();