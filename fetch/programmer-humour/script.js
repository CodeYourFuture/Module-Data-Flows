function programHumor() {
  // fetch
  fetch("https://xkcd.now.sh/?comic=latest")
    .then((response) => response.json())
    .then((data) => {
      if (!response.ok) {
        throw new Error("Failed to fetch comic");
      }
      return response.json();
      console.log(data);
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
