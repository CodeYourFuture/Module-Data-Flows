const imgEl = document.getElementById("img-element");

function setup() {
  const endpoint = "https://xkcd.now.sh/?comic=latest";

  const fetchImg = async () => {
    const response = await fetch(endpoint);
    return await response.json();
  };

  fetchImg().then((image) => {
    console.log(image);
    render(image.img);
  });
}

function render(imageSrc) {
  imgEl.src = imageSrc;
}

window.onload = setup;
