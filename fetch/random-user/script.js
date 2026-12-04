const url = "https://randomuser.me/api/";

const message = document.getElementById("message");
const photo = document.getElementById("photo");
const nameBox = document.getElementById("name");
const countryBox = document.getElementById("country");
const button = document.getElementById("new-btn");

async function getRandomUser() {
  message.textContent = "Loading user...";
  button.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    if (!data.results || data.results.length === 0) {
      throw new Error("The API returned no users.");
    }
    const user = data.results[0];
    const fullName = `${user.name.first} ${user.name.last}`;

    photo.src = user.picture.large;
    photo.alt = `Photo of ${fullName}`;
    nameBox.textContent = fullName;
    countryBox.textContent = `From ${user.location.country}`;
    message.textContent = "";
  } catch (error) {
    console.error("Something went wrong:", error);
    message.textContent = "Sorry, couldn't load the comic. Try again later.";
  } finally {
    button.disabled = false;
  }
}
button.addEventListener("click", getRandomUser);
getRandomUser();
