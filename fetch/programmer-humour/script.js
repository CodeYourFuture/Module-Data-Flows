async function fetchComic() {
  const url = "https://xkcd.now.sh/?comic=latest";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();

    console.log(result);

    document.getElementById("comic-image").src = result.img;
    document.getElementById("comic-image").alt = result.alt;
    document.getElementById("comic-title").textContent = result.title;
  } catch (error) {
    console.error(error.message);

    document.getElementById("comic-title").textContent =
      "Failed to load comic. Please try again.";
  }
}

fetchComic();
