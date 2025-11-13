import { useEffect, useMemo, useState } from "react";
import { mockData, months } from "../data/salesData";

export function useSalesFilters() {
  // Opções de categoria: [{ value: "comida", label: "Comida" }, ...]
  const categoryOptions = useMemo(
    () =>
      Object.entries(mockData).map(([id, obj]) => ({
        value: id,
        label: obj.label,
      })),
    []
  );

  const [category, setCategory] = useState(
    categoryOptions[0]?.value || ""
  );
  const [product, setProduct] = useState("");
  const [brand, setBrand] = useState("");

  // Opções de produto para a categoria atual
  const productOptions = useMemo(() => {
    if (!category) return [];
    
    const categoryObj = mockData[category];
    
    if (!categoryObj) return [];
    const products = categoryObj.products || {};
    
    return Object.entries(products).map(([id, obj]) => ({
      value: id,
      label: obj.label,
    }));
  
  }, [category]);
  
  // Opções de marca para o produto atual
  const brandOptions = useMemo(() => {
    if (!category || !product) return [];
    
    const categoryObj = mockData[category];
    if (!categoryObj) return [];
    
    const productObj = categoryObj.products?.[product];
    if (!productObj) return [];
    
    const brands = productObj.brands || {};
    
    return Object.entries(brands).map(([id, obj]) => ({
      value: id,
      label: obj.label,
    }));
    
  }, [category, product]);
  
  
  // Dados do gráfico
  const chartData = useMemo(() => {
    if (!category || !product || !brand) return [];
    const categoryObj = mockData[category];
    
    if (!categoryObj) return [];
    const productObj = categoryObj.products?.[product];
    
    if (!productObj) return [];
    
    const brandObj = productObj.brands?.[brand];
    if (!brandObj) return [];
    
    const sales = brandObj.sales || [];
    
    return months.map((month, index) => ({
      month,
      sales: sales[index] ?? 0,
    }));
  }, [category, product, brand]);
  
  
  // Garante que a marca selecionada é válida
  useEffect(() => {
    if (!brandOptions.some((b) => b.value === brand)) {
      setBrand(brandOptions[0]?.value || "");
    }
  }, [brandOptions, brand]);

  // Garante que o produto selecionado é válido
  useEffect(() => {
    if (!productOptions.some((p) => p.value === product)) {
      setProduct(productOptions[0]?.value || "");
    }
  }, [productOptions, product]);
  return {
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
  };
}
