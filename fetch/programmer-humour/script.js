const url = "https://xkcd.now.sh/?comic=latest";

const getComic = async () => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    const data = await response.json();
    console.log(data);

    const image = document.getElementById("image");
    image.src = data.img;
    image.alt = data.alt;
    
  } catch (error) {
    const errorSection = document.getElementById("errors");
    errorSection.textContent = `Error: Could not load comic, please try checking your network`;
    console.log(error);
  }
};

getComic();
