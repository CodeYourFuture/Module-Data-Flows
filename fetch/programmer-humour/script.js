const endpoint = "https://xkcd.now.sh/?comic=latest";
const imageElement = document.getElementbyId("comic")


const fetchComic = async () => {
  const response = await fetch(endpoint);
  if (!response) {
    throw new Error ("Could not load the data.")
  }
  return await response.json();
};

fetchComic().then((films) => {
  state.films = films;
  imageElement.append()
});
