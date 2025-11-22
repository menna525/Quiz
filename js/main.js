// ===== select elements =====
let menuBtn = document.getElementById("menuBtn");
let sideMenu = document.getElementById("sideMenu");

// ===== Toggle Menu =====
menuBtn.addEventListener("click", () => {
    sideMenu.classList.toggle("open");
});
// ===== Select search elements =====
let searchLi = document.querySelector('li[data-section="search"]');
let searchSection = document.getElementById("searchSection");
let searchByName = document.getElementById("searchByName");
let searchByLetter = document.getElementById("searchByLetter");
let searchResults = document.getElementById("searchResults");

// ===== Show Search Section =====
searchLi.addEventListener("click", () => {
    // Hide all sections
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");

    // Show search section
    searchSection.style.display = "block";
});

// ===== Fetch Meals by Name =====
searchByName.addEventListener("input", async () => {
    let query = searchByName.value.trim();
    if (query !== "") {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        let data = await res.json();
        displayMeals(data.meals);
    } else {
        searchResults.innerHTML = "";
    }
});

// ===== Fetch Meals by First Letter =====
searchByLetter.addEventListener("input", async () => {
    let letter = searchByLetter.value.trim();
    if (letter !== "") {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
        let data = await res.json();
        displayMeals(data.meals);
    } else {
        searchResults.innerHTML = "";
    }
});

// ===== Function to Display Meals =====
function displayMeals(meals) {
    if (meals) {
        searchResults.innerHTML = meals.map(meal => `
      <div class="meal-card" onclick="showMealDetails(${meal.idMeal})">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
        <div class="meal-info">
         <h3>${meal.strMeal}</h3>
         </div>
      </div>
    `).join('');
    } else {
        searchResults.innerHTML = "<p>No meals found</p>";
    }
}

// ===== Placeholder for Details Function =====
function showMealDetails(id) {
    alert("Meal ID: " + id + "\nDetails section coming next!");
}
let mealDetailsSection = document.getElementById("mealDetailsSection");














// ===== Function to Show Meal Details =====
async function showMealDetails(id) {
    // Hide all sections
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");

    // Show details section
    mealDetailsSection.style.display = "block";

    // Fetch meal details
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let meal = data.meals[0];

    // Build ingredients list
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== "") {
            ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
        }
    }

    // Build tags
    let tags = meal.strTags ? meal.strTags.split(",") : [];

    // Build HTML
    mealDetailsSection.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
    <div class="details-container">
      <p><strong>Category:</strong> ${meal.strCategory}</p>
      <p><strong>Area:</strong> ${meal.strArea}</p>
      <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
      <p><strong>Ingredients:</strong></p>
      <ul class="recipes-list">
        ${ingredients.map(ing => `<li>${ing}</li>`).join("")}
      </ul>
      ${tags.length > 0 ? `<div class="tags"><strong>Tags:</strong> ${tags.map(tag => `<span>${tag}</span>`).join("")}</div>` : ""}
      ${meal.strSource ? `<p><a href="${meal.strSource}" target="_blank">Source</a></p>` : ""}
      ${meal.strYoutube ? `<p><a href="${meal.strYoutube}" target="_blank">YouTube Video</a></p>` : ""}
    </div>
  `;
}



























let categoriesLi = document.querySelector('li[data-section="categories"]');
let categoriesSection = document.getElementById("categoriesSection");

categoriesLi.addEventListener("click", async () => {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    categoriesSection.style.display = "block";

    // Fetch categories
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data = await res.json();
    categoriesSection.innerHTML = `
    <h2 class='text-white'>Categories</h2>
    <div class="searchResults">
      ${data.categories.map(cat => `
        <div class="meal-card bg-black" onclick="fetchMealsByCategory('${cat.strCategory}')">
          <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}" />
          <h3 class='text-white'>${cat.strCategory}</h3>
        </div>
      `).join('')}
    </div>
  `;
});

async function fetchMealsByCategory(category) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    let data = await res.json();
    displayMeals(data.meals);
}
let areaLi = document.querySelector('li[data-section="area"]');
let areaSection = document.getElementById("areaSection");

areaLi.addEventListener("click", async () => {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    areaSection.style.display = "block";











    // Fetch areas
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await res.json();
    areaSection.innerHTML = `
    <h2>Areas</h2>
    <div class="searchResults">
      ${data.meals.map(area => `
        <div class="meal-card" onclick="fetchMealsByArea('${area.strArea}')">
          <h3>${area.strArea}</h3>
        </div>
      `).join('')}
    </div>
  `;
});

async function fetchMealsByArea(area) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();
    displayMeals(data.meals);
}















let ingredientsLi = document.querySelector('li[data-section="ingredients"]');
let ingredientsSection = document.getElementById("ingredientsSection");

ingredientsLi.addEventListener("click", async () => {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    ingredientsSection.style.display = "block";

    // Fetch ingredients
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await res.json();
    // Show first 20 ingredients to keep it simple
    ingredientsSection.innerHTML = `
    <h2>Ingredients</h2>
    <div class="searchResults">
      ${data.meals.slice(0, 20).map(ing => `
        <div class="meal-card" onclick="fetchMealsByIngredient('${ing.strIngredient}')">
          <h3>${ing.strIngredient}</h3>
        </div>
      `).join('')}
    </div>
  `;
});

async function fetchMealsByIngredient(ingredient) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
    let data = await res.json();
    displayMeals(data.meals);
}





























let contactLi = document.querySelector('li[data-section="contact"]');
let contactSection = document.getElementById("contactSection");
let contactForm = document.getElementById("contactForm");
let submitBtn = document.getElementById("submitBtn");

// Regex Patterns
let nameRegex = /^[a-zA-Z ]{3,20}$/;
let emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,4}$/;
let phoneRegex = /^[0-9]{10,14}$/;
let passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

// Show Contact Section
contactLi.addEventListener("click", () => {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    contactSection.style.display = "block";
});









// Check Validation Function
function checkValidation() {
    let nameValid = nameRegex.test(document.getElementById("name").value);
    let emailValid = emailRegex.test(document.getElementById("email").value);
    let phoneValid = phoneRegex.test(document.getElementById("phone").value);
    let passwordValid = passwordRegex.test(document.getElementById("password").value);

    submitBtn.disabled = !(nameValid && emailValid && phoneValid && passwordValid);
}

// Add Event Listeners
["name", "email", "phone", "password"].forEach(id => {
    document.getElementById(id).addEventListener("input", checkValidation);
});

// Optional: prevent default submit
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
});
let defaultMealsSection = document.getElementById("defaultMealsSection");

async function loadDefaultMeals() {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    defaultMealsSection.style.display = "block";

    // Fetch meals - مثلاً نجيب أول 20 وجبة من search.php?s=
    let res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
    let data = await res.json();
    let meals = data.meals ? data.meals.slice(0, 20) : [];

    defaultMealsSection.innerHTML = `
    <h2 class='text-white'>Some Meals</h2>
    <div class="searchResults">
      ${meals.map(meal => `
        <div class="meal-card" onclick="showMealDetails(${meal.idMeal})">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
          <h3>${meal.strMeal}</h3>
        </div>
      `).join('')}
    </div>
  `;
}

// Load default meals when page opens
window.addEventListener("DOMContentLoaded", loadDefaultMeals);
