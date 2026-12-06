import { render } from "./script.js";

export async function fetchApi() {
  try {
    const response = await fetch("https://xkcd.now.sh/?comic=latest");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    document.getElementById("error-msg").textContent =
      "Failed to load the comic.";
  }
}
