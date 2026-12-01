// let TheList = [];
//
// let cards;
//
// async function loadthelist() {
//     try {
//         const response = await fetch("data/thejson.json");
//         //json to javascript
//         TheList = await response.json();
//         console.log(TheList);
//         showSelectScreen();
//     } catch (err) {
//         console.error("Error loading The List:", err);
//     }
// }

const pokemon = [
    { name: "Emberfox", type: "fire", rarity: 1, value: 2 },
    { name: "Blazehron", type: "fire", rarity: 3, value: 40 },
    { name: "Tidepup", type: "water", rarity: 1, value: 3 },
    { name: "Coralynx", type: "water", rarity: 2, value: 12 },
    { name: "Sproutle", type: "grass", rarity: 1, value: 1 },
    { name: "Thornback", type: "grass", rarity: 2, value: 10},
    { name: "Voltmouse", type: "electric", rarity: 1, value: 4 },
    { name: "Stormwing", type: "electric", rarity: 3, value: 50 },

];

const monlist = document.getElementById("monlist");


function filteredpokemon() {

    const selectedtype = monlist.value;

    const filteredmon = pokemon.filter(pokemon => {
        return selectedtype === "all" || pokemon.type === selectedtype;
    });

    const displaymon = filteredmon.map (pokemon => {
        return `<li> ${pokemon.name} (${pokemon.type}) (Rarity : ${pokemon.rarity}) ($${pokemon.value})</li>`;
    }).join("");

    document.getElementById("monfilter").innerHTML = displaymon;

}

monlist.addEventListener("change", filteredpokemon)

filteredpokemon();



const combinedvalue = pokemon.reduce((sum, pokemon) => {
    return sum + pokemon.value;
}, 0);

document.getElementById("amountdisplay").textContent = "Showing cards with $" + combinedvalue + " total";

console.log(combinedvalue);

let packopen = document.getElementById("packopen");

packopen.addEventListener("click", (event) => {
    //
    // const random = Math.floor(Math.random() * pokemon.length);
    //
    // console.log(random, pokemon[random]);
    //
    // document.getElementById("binderdisplay").innerHTML = random, pokemon.name;

    let random = pokemon.sort(() => 0.5 - Math.random())[0];
    console.log(random);

    const displaystring = `Name: ${random.name} | Type: ${random.type} | Rarity: ${random.rarity} | Value: $${random.value}`;

    document.getElementById("binderdisplay").innerHTML = displaystring;
    
})

let clearbinder = document.getElementById("clearbinder");

clearbinder.addEventListener("click", () => {
    document.getElementById("binderdisplay").value = "";
})








//array of data,
// cards have name type value and rarity and money value
//click on open pack, randomly pull a card from the array
//and put it in the binder
//if highest level rarity it should give message
// reset button to clear binder
// filter for type

// showing cards worth and shows the amount of money in the array