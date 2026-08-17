const regionSelector = document.getElementById("region-selector");
const resultsContainer = document.getElementById("results-container");
const searchInput = document.getElementById("search-input");
const darkToggle = document.getElementById("dark-toggle");

let countriesData = [];

/* Fetch by region */
regionSelector.addEventListener("change", () => {
  const region = regionSelector.value;
  if (!region) return;

  fetch(`https://restcountries.com/v3.1/region/${region}`)
    .then(res => res.json())
    .then(data => {
      countriesData = data;
      displayCountries(data);
    })
    .catch(() => {
      resultsContainer.innerHTML = "<p>Error loading data</p>";
    });
});

/* Search filter */
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = countriesData.filter(country =>
    country.name.common.toLowerCase().includes(keyword)
  );
  displayCountries(filtered);
});

/* Display country cards */
function displayCountries(data) {
  resultsContainer.innerHTML = "";

  data.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${country.flags.png}">
      <h3>${country.name.common}</h3>
      <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
      <p><strong>Pop:</strong> ${country.population.toLocaleString()}</p>
    `;

    resultsContainer.appendChild(card);
  });
}

/* Dark mode toggle */
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
