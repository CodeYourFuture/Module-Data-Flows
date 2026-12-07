fetch("https://xkcd.now.sh/?comic=latest")
  .then((response) => response.json())
  .then((comic) => {
    const list = document.getElementById("comic");

    const title = document.createElement("h2");
    title.textContent = comic.title;

    const img = document.createElement("img");
    img.src = comic.img;
    img.alt = comic.alt;

    list.append(title, img);
  });
