const statusMsg = document.getElementById("status-msg");
const imgEL = document.getElementById("img-element");

async function setup() {
  statusMsg.innerText = "Loading image...";

  const url = "https://xkcd.now.sh/?comic=latest";

  const fetchImg = async () => {
    let response;

    try {
      response = await fetch(url);
    } catch (error) {
      throw new Error(`Network/request failed: ${error.message}`);
    }

    if (!response.ok) {
      throw new Error(
        `Server error: HTTP ${response.status} ${response.statusText}`
      );
    }

    try {
      return await response.json();
    } catch (error) {
      throw new Error(`Failed to read or parse JSON: ${error.message}`);
    }
  };

  fetchImg()
    .then((image) => {
      statusMsg.innerText = "";
      render(image);
    })
    .catch((error) => {
      statusMsg.innerText = error.message;
      console.error(error);
    });
}

function render(image) {
  imgEL.src = image.img;
  imgEL.alt = image.alt;
}

window.onload = setup;
