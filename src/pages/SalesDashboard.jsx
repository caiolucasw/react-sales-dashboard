import TopBar from "../components/layout/TopBar";
import FiltersBar from "../components/filters/FiltersBar";
import SalesChart from "../components/chart/SalesChart";
import { useSalesFilters } from "../hooks/useSalesFilters";

const SalesDashboard = () => {
  const {
    category,
    setCategory,
    product,
    setProduct,
    brand,
    setBrand,
    categoryOptions,
    productOptions,
    brandOptions,
    chartData,
  } = useSalesFilters();

  const currentCategoryLabel =
    categoryOptions.find((c) => c.value === category)?.label || "—";

  const currentProductLabel =
    productOptions.find((p) => p.value === product)?.label || "—";

  const currentBrandLabel =
    brandOptions.find((b) => b.value === brand)?.label || "—";

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />

      <main className="flex-1 flex flex-col px-4 py-6 md:px-10">
        <section className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
          <FiltersBar
            category={category}
            setCategory={setCategory}
            product={product}
            setProduct={setProduct}
            brand={brand}
            setBrand={setBrand}
            categoryOptions={categoryOptions}
            productOptions={productOptions}
            brandOptions={brandOptions}
          />

          <div className="text-center mb-4">
            <h2 className="text-base md:text-lg font-semibold text-slate-800">
              Vendas por mês
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {currentCategoryLabel} &raquo; {currentProductLabel} &raquo;{" "}
              {currentBrandLabel}
            </p>
          </div>

          <SalesChart data={chartData} />
        </section>

        <footer className="mt-6 text-center text-xs text-slate-400">
          Dashboard de vendas
        </footer>
      </main>
    </div>
  );
};

export default SalesDashboard;
