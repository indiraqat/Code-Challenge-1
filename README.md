# Product Catalog with Cascading Filters

A product catalog page with three dependent dropdowns (Main Category, Sub-Category, Brand). Built with React, React Router DOM (Data API) and Tailwind CSS.

## Setup

```bash
npm create vite@latest product-catalog -- --template react
cd product-catalog
npm install react-router-dom tailwindcss @tailwindcss/vite
```

Add the Tailwind plugin in `vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Replace the files in `src/` with the ones in this project, then run `npm run dev`.

## How It Works

1. **Data loading** (`loader.js`): `fetchCatalog()` returns the JSON data like an API call. The router's `loader` calls it before the page renders.
2. **URL as state**: filters live in the URL (`?category=C1&subcategory=S1&brand=B1`). The loader reads them, so a refresh keeps the filters.
3. **Cascading dropdowns**: Sub-Category options only exist when a category is in the URL, and Brand options only when a sub-category is in the URL. Otherwise the list is empty and the select is `disabled`.
4. **Changing a filter** (`handleChange`): updates the URL with `setSearchParams`. Changing a parent filter removes the child filters.
5. **Filtering products**: the loader keeps only the products that match the filters in the URL.
6. **Breadcrumb and product grid**: both are rendered from the loader data, so they update whenever the URL changes.
7. **Reset Filter**: `setSearchParams({})` clears the URL and returns to the initial state.

## Screenshots

Initial state (only Main Category is populated):

![Initial state](screenshots/initial.png)

Cascading dropdowns (Sub-Category selected, Brand now enabled):

![Cascading dropdowns](screenshots/cascade.png)

Filtered product list with breadcrumb:

![Filtered list](screenshots/filtered.png)