
const API_URL = "https://xkcd.now.sh/?comic=latest";

const comicContainer = document.getElementById("comic-container");
const errorMessage = document.getElementById("error-message");

// Function to fetch and display the latest comic
async function getLatestComic() {
  try {
    const response = await fetch(API_URL);

    // Check if the request was successful
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // Convert the response into JSON
    const data = await response.json();

    // Log the received JSON data to the console
    console.log(data);

    // Check that the image URL exists
    if (!data.img) {
      throw new Error("Comic image not found.");
    }

    // Clear the loading message and previous errors
    comicContainer.innerHTML = "";
    errorMessage.textContent = "";

    // Create the comic title
    const title = document.createElement("h2");
    title.textContent = data.title || "Latest XKCD Comic";

// Create the comic image
const image = document.createElement("img");
image.src = data.img;
image.alt = data.alt || "XKCD comic";

image.onerror = function () {
  errorMessage.textContent = "Unable to load the comic image.";
};
    // Create the comic description
    const description = document.createElement("p");
    description.textContent = data.alt || "";

    // Display the title, image and description
    comicContainer.append(title, image, description);

  } catch (error) {
    // Log the error to the console
    console.error("Error fetching comic:", error);

    // Display an error message on the webpage
    comicContainer.innerHTML = "";
    errorMessage.textContent =
      "Sorry, we couldn't load the comic. Please try again later.";
  }
}

// Call the function
getLatestComic();
