const recipeList = document.querySelector("#recipe-list");
const categorySelect = document.querySelector("#category");
const countMessage = document.querySelector("#count");

function showCategory() {
    const choice = categorySelect.value;
    let chosenRecipes = recipes;

    if (choice !== "All") {
        chosenRecipes = recipes.filter(function (recipe) {
            return recipe.category === choice;
        });
    }

    countMessage.textContent = `Showing ${chosenRecipes.length} recipes`;
    showRecipes(chosenRecipes, recipeList);
}

categorySelect.addEventListener("change", showCategory);

showCategory();
