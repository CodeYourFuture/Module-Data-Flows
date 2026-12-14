function programHumor() {
  fetch("https://xkcd.now.sh/?comic=latest")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch comic");
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      const image = document.createElement("img");
      image.src = data.img;
      const comic = document.getElementById("comic");
      comic.append(image);
    })
    .catch((error) => {
      console.error("Something went wrong:", error);
      document.getElementById("comic").textContent =
        "Sorry, the comic couldn't be loaded. Please try again later.";
    });
}

programHumor();
