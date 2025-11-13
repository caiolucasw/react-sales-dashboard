import React from "react";
import FilterSelect from "./FilterSelect";

const FiltersBar = ({
  category,
  setCategory,
  product,
  setProduct,
  brand,
  setBrand,
  categoryOptions,
  productOptions,
  brandOptions,
}) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
      <FilterSelect
        label="Categoria"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={categoryOptions}
        disabled={!categoryOptions.length}
      />
      <FilterSelect
        label="Produto"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        options={productOptions}
        disabled={!productOptions.length}
      />
      <FilterSelect
        label="Marca"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        options={brandOptions}
        disabled={!brandOptions.length}
      />
    </div>
  );
};

export default FiltersBar;
