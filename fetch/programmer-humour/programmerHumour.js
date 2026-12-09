const statusMsgEl = document.getElementById("status-msg");
const imgEl = document.getElementById("img-element");

function setup() {
  statusMsgEl.innerText = "Loading image...";
  const endpoint = "https://xkcd.now.sh/?comic=latest";

  const fetchImg = async () => {
    return fetch(endpoint).then(function (response) {
      if (!response.ok) {
        throw new Error("Failed to fetch image");
      }
      return response.json();
    });
  };

  fetchImg()
    .then((image) => {
      statusMsgEl.innerText = "";
      console.log(image);
      render(image);
    })
    .catch(function () {
      statusMsgEl.innerText = "Image couldn't be loaded";
    });
}

function render(image) {
  imgEl.src = image.img;
  imgEl.alt = image.alt;
}

window.onload = setup;
