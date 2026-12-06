import { fetchApi } from "./api.js";

export function render(data) {
  const root = document.getElementById("root");

  const card = document
    .getElementById("programmer-template")
    .content.cloneNode(true);

  card.querySelector("h2").textContent = data.title;
  card.querySelector(".comic-number").textContent = `Comic ${data.num}`;
  card.querySelector(".comic-date").textContent =
    `${data.day}/${data.month}/${data.year}`;

  card.querySelector("img").src = data.img;
  card.querySelector("img").alt = data.alt;
  card.querySelector(".comic-description").textContent = data.alt;

  root.appendChild(card);
}

const data = await fetchApi();

if (data) {
  render(data);
}
