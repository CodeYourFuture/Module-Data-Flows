async function programHumor() {
  // fetch
  fetch("https://xkcd.now.sh/?comic=latest")
    .then((response) => response.json())
    .then((data) => {
      const image = document.createElement("img");
      image.src = data.img;
      const comic = document.getElementById("comic");
      comic.append(image);
    })
    .catch((error) => {
      console.error("Something went wrong:", error);
    });
}

programHumor();
