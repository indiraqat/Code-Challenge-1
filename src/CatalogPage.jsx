import { useLoaderData, useSearchParams } from "react-router-dom";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function FilterSelect({ label, name, value, options, disabled, onChange }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
      {label}
      <select
        name={name}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="border border-neutral-300 bg-white px-3 py-2 text-base font-normal text-neutral-900 disabled:bg-neutral-100 disabled:text-neutral-400"
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function CatalogPage() {
  const { categories, subCategoryOptions, brandOptions, products, selected } =
    useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const subcategory = searchParams.get("subcategory") || "";
  const brand = searchParams.get("brand") || "";

  function handleChange(event) {
    const { name, value } = event.target;
    const next = new URLSearchParams(searchParams);

    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }

    // note to self: changing a parent filter (it basically clears the filters below it)
    if (name === "category") {
      next.delete("subcategory");
      next.delete("brand");
    }
    if (name === "subcategory") {
      next.delete("brand");
    }

    setSearchParams(next);
  }

  function handleReset() {
    setSearchParams({});
  }

  const breadcrumbItems = [
    selected.category,
    selected.subCategory,
    selected.brand,
  ].filter(Boolean);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">
        Product Catalog
      </h1>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <FilterSelect
          label="Main Category"
          name="category"
          value={category}
          options={categories}
          disabled={false}
          onChange={handleChange}
        />
        <FilterSelect
          label="Sub-Category"
          name="subcategory"
          value={subcategory}
          options={subCategoryOptions}
          disabled={!category}
          onChange={handleChange}
        />
        <FilterSelect
          label="Brand"
          name="brand"
          value={brand}
          options={brandOptions}
          disabled={!subcategory}
          onChange={handleChange}
        />
        <button
          type="button"
          onClick={handleReset}
          className="border border-neutral-900 bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-700"
        >
          Reset Filter
        </button>
      </div>

      <nav
        className="product-breadcrumb mb-6 text-sm text-neutral-600"
        aria-label="breadcrumb"
      >
        <ol className="flex flex-wrap gap-2">
          <li>All Products</li>
          {breadcrumbItems.map((item) => (
            <li key={item.id} className="flex gap-2">
              <span>/</span>
              <span>{item.name}</span>
            </li>
          ))}
        </ol>
      </nav>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <article key={product.id} className="border border-neutral-300 p-4">
            <h2 className="mb-2 font-medium text-neutral-900">
              {product.name}
            </h2>
            <p className="text-neutral-600">{formatPrice(product.price)}</p>
          </article>
        ))}
      </section>
    </main>
  );
}