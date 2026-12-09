const form = document.querySelector("#share-form");
const message = document.querySelector("#message");
const sharedList = document.querySelector("#shared-list");

function getSharedRecipes() {
    const saved = localStorage.getItem("sharedRecipes");
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

function showSharedRecipes() {
    const shared = getSharedRecipes();
    sharedList.innerHTML = "";

    if (shared.length === 0) {
        sharedList.innerHTML = `<li>You have not shared any recipes yet.</li>`;
        return;
    }

    shared.forEach(function (recipe) {
        sharedList.innerHTML += `<li>${recipe.recipeName} (${recipe.category}, ${recipe.time} minutes)</li>`;
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const newRecipe = {
        yourName: document.querySelector("#your-name").value,
        recipeName: document.querySelector("#recipe-name").value,
        category: document.querySelector("#recipe-category").value,
        time: document.querySelector("#recipe-time").value,
        ingredients: document.querySelector("#ingredients").value,
        steps: document.querySelector("#steps").value
    };

    const shared = getSharedRecipes();
    shared.push(newRecipe);
    localStorage.setItem("sharedRecipes", JSON.stringify(shared));

    if (newRecipe.time <= 30) {
        message.textContent = `Thank you, ${newRecipe.yourName}! Your quick recipe "${newRecipe.recipeName}" was saved.`;
    } else {
        message.textContent = `Thank you, ${newRecipe.yourName}! Your recipe "${newRecipe.recipeName}" was saved.`;
    }

    form.reset();
    showSharedRecipes();
});

showSharedRecipes();
