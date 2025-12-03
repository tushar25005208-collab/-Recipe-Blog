const recipes = [{ name: "Paneer Tikka", details: "- Ingredients: Paneer cubes, yogurt, ginger-garlic paste, chili powder, garam masala.- Method: Marinate paneer in spiced yogurt → grill/bake until golden → serve with mint chutney.", rating: 0 },
{ name: "Dal Tadka", details: "- Ingredients: Toor dal (yellow pigeon peas), onion, tomato, garlic, cumin, turmeric.- Method: Cook dal until soft → temper with ghee, cumin, garlic, chili → mix and serve with rice.", rating: 0 },
{ name: "Chole (Chickpea Curry)", details: "- Ingredients: Chickpeas, onion, tomato, ginger-garlic paste, chole masala.- Method: Pressure cook chickpeas → simmer in spiced onion-tomato gravy → garnish with coriander.", rating: 0 },
{ name: "Palak Paneer", details: "- Ingredients: Spinach puree, paneer cubes, garlic, ginger, garam masala.- Method: Blanch spinach → puree → cook with spices → add paneer cubes and simmer.", rating: 0 },
{ name: "Aloo Gobi", details: "- Ingredients: Potatoes, cauliflower, turmeric, cumin, coriander powder.- Method: Stir-fry potatoes & cauliflower with spices until tender → garnish with coriander.", rating: 0 },
{ name: "Vegetable Biryani", details: "- Ingredients: Basmati rice, mixed vegetables, saffron, yogurt, whole spices.- Method: Layer half-cooked rice and spiced vegetables → seal pot → slow cook (dum) until aromatic.", rating: 0 },
{ name: "Masoor Dal (Red Lentil Curry)", details: "- Ingredients: Red lentils, onion, tomato, turmeric, cumin, garlic.- Method: Boil lentils → temper with onion, tomato, garlic, cumin → simmer until thick.", rating: 0 },
{ name: "Bhindi Masala (Okra Curry)", details: "- Ingredients: Okra, onion, tomato, cumin, coriander powder.- Method: Sauté okra until non-sticky → add onion-tomato masala → cook until tender.", rating: 0 },
{ name: "Dosa with Sambar", details: "- Ingredients: Fermented rice-lentil batter, sambar (toor dal, tamarind, vegetables, spices).- Method: Spread batter thin on hot pan → serve crispy dosa with tangy sambar.", rating: 0 },
{ name: "Gajar Ka Halwa (Carrot Pudding)", details: "- Ingredients: Carrots, milk, sugar, ghee, cardamom, nuts.- Method: Grate carrots → cook in milk → add sugar, ghee, cardamom → garnish with nuts.", rating: 0 }];

const recipeList = document.getElementById("recipeList");
const searchBar = document.getElementById("searchBar");
const recipeForm = document.getElementById("recipeForm");

function displayRecipes(list) {
  recipeList.innerHTML = "";
  list.forEach((recipe, index) => {
    const recipeDiv = document.createElement("div");
    recipeDiv.classList.add("recipe");

    recipeDiv.innerHTML = `
      <h3>${recipe.name}</h3>
      <p>${recipe.details}</p>
      <div class="rating" data-index="${index}">
        ${[1,2,3,4,5].map(star => `<span data-star="${star}">&#9733;</span>`).join("")}
      </div>
    `;

    recipeList.appendChild(recipeDiv);
  });

  addRatingListeners();
}

function addRatingListeners() {
  document.querySelectorAll(".rating span").forEach(star => {
    star.addEventListener("click", function() {
      const index = this.parentElement.dataset.index;
      const rating = this.dataset.star;
      recipes[index].rating = rating;
      updateStars(this.parentElement, rating);
    });
  });
}

function updateStars(ratingDiv, rating) {
  ratingDiv.querySelectorAll("span").forEach(star => {
    star.classList.toggle("active", star.dataset.star <= rating);
  });
}

searchBar.addEventListener("input", () => {
  const searchTerm = searchBar.value.toLowerCase();
  const filtered = recipes.filter(r => r.name.toLowerCase().includes(searchTerm));
  displayRecipes(filtered);
});

recipeForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("recipeName").value;
  const details = document.getElementById("recipeDetails").value;
  recipes.push({ name, details, rating: 0 });
  displayRecipes(recipes);
  recipeForm.reset();
});

// Initial load
displayRecipes(recipes);