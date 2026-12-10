const fetchHumour = async () => {
  try {
    const response = await fetch("https://xkcd.now.sh/?comic=latest");
    console.log(response);
    if (!response.ok) {
      throw new Error("could not fetch the provided URL");
    }
    const data = await response.json();
    renderImage(data);
  } catch (error) {
    console.error(error);
    imageContainer.textContent = `Error:${error.message}`;
  }
};
const imageContainer = document.getElementById("image-container");
const imageHumor = document.getElementById("img-display");
function renderImage(humour) {
  imageHumor.src = humour.img;
  imageHumor.alt = humour.alt;
}
fetchHumour();
