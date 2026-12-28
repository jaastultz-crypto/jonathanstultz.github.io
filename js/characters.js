const characters = [
    {
        name: "Lilac",
        gender: "Female",
        personality: "Huge nerd. More details will be added later.",
        age: "15",
        ethnicity: "Korean American"
    }
];

const characterList = document.getElementById("character-list");

if (!characterList) {
    console.error("Couldn't find the character-list element!");
} else {
    characters.forEach(character => {
        const card = document.createElement("div");

        card.innerHTML = `
            <h2>${character.name}</h2>
            <p>Gender: ${character.gender}</p>
            <p>Personality: ${character.personality}</p>
            <p>Age: ${character.age}</p>
            <p>Ethnicity: ${character.ethnicity}</p>
        `;

        characterList.appendChild(card);
    });
}
