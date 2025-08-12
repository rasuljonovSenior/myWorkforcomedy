const category = document.getElementById("category");
const cards = document.getElementById("cards");

async function getData(style) {
  try {
    const response = await fetch(
      `https://jsonbek.uz/api/products?style=${style}`
    );
    const data = await response.json();
    showCards(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

function showCards(data) {
  cards.innerHTML = "";

  data.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `Narxi:  ${item.price}  som`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(price);

    cards.appendChild(card);
  });
}

category.addEventListener("change", () => {
  const selected = category.value;
  getData(selected);
});

getData("comedy");
