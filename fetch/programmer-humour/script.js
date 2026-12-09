const fetchHumour = async () => {
  const response = await fetch("https://xkcd.now.sh/?comic=latest");
  return await response.json();
};

fetchHumour()
  .then((data) => {
    //const fetchedData = data;
    renderImage(data);
    console.log(data);
  })

  .catch((error) => console.error(error));

function renderImage(humour) {
  const imageHumor = document.getElementById("img-display");
  const imageContainer = document.getElementById("image-container");
  imageHumor.src = humour.img;
  imageHumor.alt = humour.alt;

  imageContainer.append(imageHumor);
}
