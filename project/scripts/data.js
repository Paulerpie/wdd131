const recipes = [
    {
        id: 1,
        name: "Jollof Rice",
        category: "Rice",
        time: 60,
        image: "images/Jollof.webp",
        alt: "A white dish of red jollof rice topped with grilled chicken and pepper skewers",
        ingredients: [
            "3 red bell peppers",
            "3 plum tomatoes",
            "2 medium onions (1 for blending, 1 for frying)",
            "2 scotch bonnet peppers (use less if you do not like spice)",
            "1/4 cup water",
            "1/2 cup oil",
            "4 tablespoons tomato paste",
            "4 cloves garlic, minced",
            "1 tablespoon grated ginger",
            "2 bay leaves",
            "1 tablespoon thyme",
            "1 tablespoon curry powder",
            "1 tablespoon chicken bouillon powder",
            "1 teaspoon salt",
            "4 cups long-grain rice, washed",
            "3 to 4 cups chicken stock",
            "1 large tomato, sliced",
            "1 medium onion, sliced"
        ],
        steps: [
            "Blend the bell peppers, plum tomatoes, 1 onion, and scotch bonnets with the water until smooth.",
            "Heat the oil in a large pot. Fry the other onion for 3 minutes.",
            "Add the tomato paste and fry for 5 minutes.",
            "Add the garlic, ginger, and bay leaves. Cook for 2 minutes.",
            "Pour in the blended mix and cook for 10 to 15 minutes until it is thick.",
            "Add the thyme, curry powder, bouillon, and salt. Cook for 5 more minutes.",
            "Stir in the washed rice, then add the chicken stock.",
            "Cover the pot tightly and boil on high heat for 5 minutes.",
            "Turn the heat to low and cook for about 30 minutes until the rice is soft.",
            "Add the sliced tomato and onion, cover, and turn off the heat. Remove the bay leaves and serve."
        ]
    },
    {
        id: 2,
        name: "Amala",
        category: "Swallow",
        time: 10,
        image: "images/Amala.webp",
        alt: "A bowl of orange Nigerian soup with meat pieces, held in two hands",
        ingredients: [
            "2 cups yam flour, sifted",
            "4 cups water",
            "1/4 to 1/2 cup extra hot water, if needed"
        ],
        steps: [
            "Boil 4 cups of water in a large pot.",
            "Turn the heat to medium. Pour in the yam flour and stir fast so it does not form lumps.",
            "Scrape the sides of the pot and add a splash of water.",
            "Cover the pot and cook on low to medium heat for about 5 minutes.",
            "Stir well. Add a little hot water if it is too stiff. Add a little flour if it is too wet.",
            "Keep stirring until the amala is smooth and stretchy. Serve hot with soup or stew."
        ]
    },
    {
        id: 3,
        name: "Afang Soup",
        category: "Soup",
        time: 60,
        image: "images/Afang.jpg",
        alt: "A white bowl of green afang soup next to a plate of fufu",
        ingredients: [
            "15 cups sliced fresh waterleaves",
            "3 cups ground ukazi leaves",
            "2 kg assorted meat",
            "1 medium stockfish head",
            "2 medium dried or smoked fish",
            "1/2 cup ground crayfish",
            "1 1/2 cups palm oil",
            "6 fresh red peppers, ground",
            "3 seasoning cubes",
            "Salt to taste",
            "1 cup periwinkles (optional)",
            "Snails (optional)"
        ],
        steps: [
            "Grind the ukazi leaves. They make the soup thick.",
            "Season the meat with salt and 2 seasoning cubes.",
            "Slice the waterleaves and let the water drain out.",
            "Wash the stockfish and dried fish. Add them to the meat and cook until soft and the pot is almost dry.",
            "Add the palm oil, crayfish, ground pepper, snails, 1 seasoning cube, and salt. Cook for 3 to 5 minutes.",
            "Add the waterleaves and cook for about 6 minutes, stirring all the time.",
            "Add the ground ukazi, stir, and cover the pot. Cook for 5 more minutes, stirring every 2 minutes.",
            "Serve hot with fufu, eba, or pounded yam."
        ]
    }
];

function getFavorites() {
    const saved = localStorage.getItem("favorites");
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

function toggleFavorite(id) {
    const favorites = getFavorites();
    if (favorites.includes(id)) {
        const index = favorites.indexOf(id);
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function showRecipes(list, container) {
    const favorites = getFavorites();
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `<p>No recipes found.</p>`;
        return;
    }

    list.forEach(function (recipe) {
        let buttonText = "Save Recipe";
        if (favorites.includes(recipe.id)) {
            buttonText = "Saved";
        }

        const ingredientItems = recipe.ingredients.map(function (item) {
            return `<li>${item}</li>`;
        }).join("");

        const stepItems = recipe.steps.map(function (step) {
            return `<li>${step}</li>`;
        }).join("");

        container.innerHTML += `
            <article class="card">
                <img src="${recipe.image}" alt="${recipe.alt}" loading="lazy" width="800" height="533">
                <h3>${recipe.name}</h3>
                <p>${recipe.category} | ${recipe.time} minutes</p>
                <details>
                    <summary>View Recipe</summary>
                    <h4>Ingredients</h4>
                    <ul>${ingredientItems}</ul>
                    <h4>Steps</h4>
                    <ol>${stepItems}</ol>
                </details>
                <button type="button" class="save-button" data-id="${recipe.id}">${buttonText}</button>
            </article>
        `;
    });

    const buttons = container.querySelectorAll(".save-button");
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const id = Number(button.dataset.id);
            toggleFavorite(id);
            if (button.textContent === "Saved") {
                button.textContent = "Save Recipe";
            } else {
                button.textContent = "Saved";
            }
        });
    });
}
