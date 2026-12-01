import data from "./data.json";

// simulates fetching data from an API
async function fetchCatalog() {
  return data;
}

export async function catalogLoader({ request }) {
  // 1. note to self: will read the current filters from the URL
  const params = new URL(request.url).searchParams;
  const category = params.get("category");
  const subcategory = params.get("subcategory");
  const brand = params.get("brand");

  const { categories, subCategories, brands, products } = await fetchCatalog();

  // 2. note to self: it'll dropdown options depend on the parent selection
  const subCategoryOptions = category
    ? subCategories.filter((item) => item.categoryId === category)
    : [];
  const brandOptions = subcategory
    ? brands.filter((item) => item.subCategoryId === subcategory)
    : [];

  // 3. note to self: it'll give each product its subcategory and category id so we can filter easily
  const productsWithIds = products.map((product) => {
    const productBrand = brands.find((item) => item.id === product.brandId);
    const productSub = subCategories.find(
      (item) => item.id === productBrand.subCategoryId
    );
    return {
      ...product,
      subCategoryId: productSub.id,
      categoryId: productSub.categoryId,
    };
  });

  // 4. note to self: keep only the products that match the selected filters
  const filteredProducts = productsWithIds.filter(
    (product) =>
      (!category || product.categoryId === category) &&
      (!subcategory || product.subCategoryId === subcategory) &&
      (!brand || product.brandId === brand)
  );

  // 5. note to self: the selected items, used by the breadcrumb
  const selected = {
    category: categories.find((item) => item.id === category),
    subCategory: subCategories.find((item) => item.id === subcategory),
    brand: brands.find((item) => item.id === brand),
  };

  return {
    categories,
    subCategoryOptions,
    brandOptions,
    products: filteredProducts,
    selected,
  };
}