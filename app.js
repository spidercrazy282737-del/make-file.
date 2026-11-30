const games = [
  {
    name: "GTA V",
    category: "OPEN WORLD",
    description: "Mod e personalizzazioni community",
    id: "GTA5"
  },
  {
    name: "FIFA 16",
    category: "CALCIO",
    description: "Rose, kit e aggiornamenti",
    id: "FIFA16"
  },
  {
    name: "THE AMAZING SPIDER-MAN 2",
    category: "SUPERHEROI",
    description: "Costumi e texture personalizzate",
    id: "CUSA00239"
  }
];

const catalog = document.getElementById("catalog");

function showGames() {
  if (!catalog) return;

  catalog.innerHTML = "";

  games.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";

    card.innerHTML = `
      <h2>${game.name}</h2>
      <span>${game.category}</span>
      <p>${game.description}</p>
      <small>ID: ${game.id}</small>
    `;

    catalog.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", showGames);
