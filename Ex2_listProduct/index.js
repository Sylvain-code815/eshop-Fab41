const kvArray = [
    { key: "Thé vert", value: 12.99 },
    { key: "Café Arabica", value: 8.99 },
    { key: "Infusion Camomille", value: 5.49 },
    { key: "Café Robusta", value: 9.99 },
];

let products = kvArray.map (({key, value}, index) => ({
    id: index + 1, // Pour appeler les produits par indice
    name: key,
    price: value,
})); // let pour le btn supprimer, pour autoriser JS à modif le tableau

let search = document.querySelector(".search-input");
let displayReduce = document.querySelector(".total-price");
const productList = document.querySelector("ul");
const btnReload = document.querySelector(".reload");
let OriginalProducts = products;

// Pour pouvoir afficher uniquement les produits filtrés, on commence par afficher aucun produits
// Après on affiche les produits filtrés plutôt que de créer une variable pour les produits qu'on n'affiche pas

const render = (display) => {
    productList.innerHTML = "";

    display.forEach(product => {
        const li = document.createElement("li");
        li.textContent = product.name + " - " + product.price + " euros ";

        const btnDelete = document.createElement("button");
        btnDelete.textContent = "Supprimer";

        btnDelete.addEventListener("click", () => {
            li.classList.add("fade-out");
            setTimeout(() => {
                products = products.filter(p => p.id !== product.id); // on filtre ici en gardant tout sauf ce qui est cliqué avec l'id
                const currentInput = search.value.toLowerCase();
                const filtered = products.filter(p => p.name.toLowerCase().includes(currentInput));
                render(filtered);
            }, 500);
        });
        li.appendChild(btnDelete);
        productList.appendChild(li);
    });

    const somme = display.reduce((acc, p) => {
        return acc + p.price;
    }, 0);

    displayReduce.textContent = "Total : " + somme + " euros"; // Correction typo : textContent
};

// D'abord tout part de la barre de recherche, si on tape dedans, cela active le filtre
// Si le filtre est activité, on ne garde que ceux qui sont reduce
// On calcul avec map les reduce
// Il faut d'abord créer le filtre pour relier à la barre de recherche
// Pour la barre de recherche, quand on tape quelque chose, on a résultat correspont à l'input des lettres.

search.addEventListener("input", (e) => {
    const input = e.target.value.toLowerCase();
    const filteredResults = products.filter(product => { // filtrage
        return product.name.toLowerCase().includes(input);
    });
    render(filteredResults);

    console.log("Résultats trouvés :", filteredResults);
});


btnReload.addEventListener("click", () => { // le btn réinitialisé
    products = OriginalProducts; // on utilise la save pour conserver les produits qu'on avait à la base
    search.value = "";
    render(OriginalProducts);
});

render(products);// Premier affichage complet au démarrage