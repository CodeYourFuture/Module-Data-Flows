async function loadPicture() {
  const url = "https://xkcd.now.sh/?comic=latest";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    document.getElementById("img").src = result.img;
    document.getElementById("img").alt = result.alt;
    document.getElementById("img-title").textContent = result.title;
  } catch (error) {
    console.error(error.message);
    document.getElementById("img-title").textContent =
      "Failed to load comic. Please try again.";
  }
}

loadPicture();
