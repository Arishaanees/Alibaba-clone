export const homeData = Array.from({ length: 10 }).map((_, sectionIndex) => ({
  id: sectionIndex,
  title: `Section ${sectionIndex + 1}`,
  type: sectionIndex % 2 === 0 ? "carousel" : "grid",
  products: Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    title: "Product " + (i + 1),
    price: "PKR " + (1000 + i * 200),
    moq: "MOQ: " + (i + 1),
    image: "https://via.placeholder.com/200",
  })),
}));