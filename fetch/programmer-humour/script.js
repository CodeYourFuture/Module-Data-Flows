const endpoint = "https://xkcd.now.sh/?comic=latest";
const imageElement = document.getElementById("comic");
const imageElement.src =

const fetchComic = async () => {
  try {
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    imageElement.src = data.img;
    imageElement.alt = data.alt || data.title;
  } catch (error) {
    console.error("Failed to fetch comic:", error);
  }
};

fetchComic();

