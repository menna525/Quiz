// Simple wrapper for TheMealDB API
const API = (function () {
    const BASE = 'https://www.themealdb.com/api/json/v1/1/';

    async function getJSON(url) {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Network error');
        return res.json();
    }

    return {
        searchByName: (q) => getJSON(`${BASE}search.php?s=${encodeURIComponent(q)}`),
        searchByLetter: (c) => getJSON(`${BASE}search.php?f=${encodeURIComponent(c)}`),
        listCategories: () => getJSON(`${BASE}list.php?c=list`),
        filterByCategory: (c) => getJSON(`${BASE}filter.php?c=${encodeURIComponent(c)}`),
        listAreas: () => getJSON(`${BASE}list.php?a=list`),
        filterByArea: (a) => getJSON(`${BASE}filter.php?a=${encodeURIComponent(a)}`),
        listIngredients: () => getJSON(`${BASE}list.php?i=list`),
        filterByIngredient: (i) => getJSON(`${BASE}filter.php?i=${encodeURIComponent(i)}`),
        lookupMeal: (id) => getJSON(`${BASE}lookup.php?i=${encodeURIComponent(id)}`)
    };
})();
