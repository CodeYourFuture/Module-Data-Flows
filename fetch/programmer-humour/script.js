async function getComic() {
  try {
    const response = await fetch("https://xkcd.now.sh/?comic=latest");

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    const data = await response.json();
    console.log(data);

    document.getElementById("comic").src = data.img;
    document.getElementById("message").textContent = data.title;
  } catch (error) {
    console.error(error);
    document.getElementById("message").textContent =
      "Something went wrong: " + error.message;
  }
}

getComic();
