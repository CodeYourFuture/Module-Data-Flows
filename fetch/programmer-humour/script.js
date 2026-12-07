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
    console.log(error);

    if (error.message.includes("HTTP 4")) {
      errorSection.textContent = `Error: ${error.message}. Please check your request.`;
    } else if (error.message.includes("HTTP 5")) {
      errorSection.textContent = `Error: Our servers are having trouble. Please try again later.`;
    } else {
      errorSection.textContent = `Error: Could not connect. Please check your network.`;
    }
  }
};

getComic();
