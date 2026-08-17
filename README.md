# Global Region Explorer

Filter countries by region (Africa, Americas, Asia, Europe, Oceania) and search by name. Includes a dark-mode toggle.

**Live file:** [index.html](index.html)

---

## Screenshots

### Explorer

![Country explorer](docs/screenshots/01-home.png)

---

## What you need

- A modern browser
- Internet access (country data is fetched from a public countries API)

No PHP, MySQL, or npm install is required.

## Step-by-step setup

1. Clone the project:
   ```bash
   git clone https://github.com/chewzees/search-for-a-country.git
   cd search-for-a-country
   ```
2. Open `index.html` in a browser, **or** copy the folder into XAMPP `htdocs` and visit:
   `http://localhost/search-for-a-country/`

## Step-by-step usage

1. Open the page and wait for countries to load.
2. Choose a region from the dropdown (Africa, Americas, Asia, Europe, Oceania).
3. Type in **Search country...** to filter by name.
4. Click **Dark Mode** to switch theme.
5. Clear the search box and set the region back to **Select Region** to see the full list again.

## If something goes wrong

- **Empty results:** check internet access; the page needs the countries API.
- **Missing styles:** this folder includes `Deco.css`. If the page looks plain, make sure that CSS file is next to `index.html`.

## Project files

| File | Role |
|------|------|
| `index.html` | Region selector, search, results |
| `script.js` | Fetch and filter countries |
| `Deco.css` | Styles |
