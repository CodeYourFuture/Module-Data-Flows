const statusMsg = document.getElementById("status-msg");
const imgEL = document.getElementById("img-element");

async function setup() {
  statusMsg.innerText = "Loading image...";
  const url = "https://xkcd.now.sh/?comic=latest";

  const fetchImg = async () => {
    return fetch(url).then(function (response) {
      if (!response.ok) {
        throw new Error("Failed get image data");
      }
      return response.json();
    });
  };
}

fetchImg()
  .then((image) => {
    statusMsg.innerText = null;
    render(image);
  })
  .catch(function () {
    statusMsg.innerText = "image is not loading please refresh the page";
  });

function render(image) {
  imgEL.src = image.img;
  imgEL.alt = image.alt;
}

window.onload = setup;
