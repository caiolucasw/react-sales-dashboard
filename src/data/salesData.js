export const months = ["Janeiro", "Fevereiro", "Março", "Abril"];

export const mockData = {
  comida: {
    label: "Comida",
    products: {
      fruta: {
        label: "Fruta",
        brands: {
          maca: { label: "Maçã", sales: [50, 500, 300, 20] },
          banana: { label: "Banana", sales: [80, 320, 450, 100] },
          laranja: { label: "Laranja", sales: [60, 510, 290, 40] },
          pera: { label: "Pera", sales: [60, 200, 290, 40] }
        }
      },
      biscoito: {
        label: "Biscoito",
        brands: {
          polvilho: { label: "Polvilho", sales: [40, 120, 200, 90] },
          trakinas: { label: "Trakinas", sales: [20, 90, 150, 60] },
          waffles: { label: "Waffles", sales: [20, 50, 150, 60] }
        }
      },
      chocolate: {
        label: "Chocolate",
        brands: {
          kitkat: { label: "KitKat", sales: [40, 120, 200, 90] },
          galak: { label: "Galak", sales: [20, 90, 150, 60] }
        }
      }
    }
  },
  bebida: {
    label: "Bebida",
    products: {
      refrigerante: {
        label: "Refrigerante",
        brands: {
          coca_cola: { label: "Coca Cola", sales: [200, 250, 230, 260] },
          pepsi: { label: "Pepsi", sales: [180, 220, 210, 240] }
        }
      },
      suco: {
        label: "Suco",
        brands: {
          suco_laranja: { label: "Suco de Laranja", sales: [90, 140, 160, 180] },
          suco_uva: { label: "Suco de Uva", sales: [70, 120, 140, 150] }
        }
      }
    }
  }
};
