const greeting = document.querySelector("#greeting");
const featuredList = document.querySelector("#featured-list");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = `Good morning! What are you cooking today?`;
} else if (hour < 18) {
    greeting.textContent = `Good afternoon! What are you cooking today?`;
} else {
    greeting.textContent = `Good evening! What are you cooking today?`;
}

showRecipes(recipes, featuredList);
