
const characterList = document.getElementById("character-list");

characters.forEach(character => {
    const card = document.createElement("div");

    card.innerHTML = `
        <h2>${character.name}</h2>
        <p>Gender: ${character.gender}</p>
        <p>Personality: ${character.personality}</p>
    `;

    characterList.appendChild(card);
});


const characters = [
    {
        name: "Lilac",
        gender: "Female",
        personality: "Nerdy ahh heck",
        age: 15
    }
];
