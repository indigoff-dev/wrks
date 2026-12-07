// Gallery data comes from wrks.design/facades.html (Aluminium) and wrks.design/bamboo.html (Bamboo).
// Bamboo Cladding leaves out BAMBOO-DECKING-7.jpg, which the live page repeats inside that set.
const gallery = (group, collection, files, maxWidth) =>
  files.map((file, i) => ({
    id: `${group}-${i + 1}`.toLowerCase().replace(/\s+/g, "-"),
    group, collection, name: String(i + 1).padStart(2, "0"), photo: file, maxWidth,
  }));

const ITEMS = [
  ...gallery("Essentials", "Aluminium", ["Bloque3_6.avif", "Bloque3_5.avif", "Bloque2_6.avif", "Bloque2_5.avif", "Bloque2_4.avif", "Bloque3_4.avif"]),
  ...gallery("Genius", "Aluminium", ["Bloque-1_2.avif", "Bloque-1_4.avif", "Bloque6_6.avif", "Bloque-4_4.avif", "Bloque6_5.avif", "Bloque6_4.avif"]),
  ...gallery("Pergolas", "Aluminium", ["pergolas-2_1.avif", "pergolas-4_1.avif", "pergolas-1_1.avif", "pergolas-6_1.avif", "pergolas-5_1.avif", "pergolas-3_1.avif"]),
  ...gallery("Bamboo Decking", "Bamboo", [1, 2, 3, 4, 5, 6, 7, 8, 10].map((n) => `BAMBOO-DECKING-${n}.jpg`), 630),
  ...gallery("Bamboo Cladding", "Bamboo", [1, 2, 3, 4, 5, 6, 8, 9].map((n) => `BAMBOO-CLADDING-${n}.jpg`), 630),
];

const CATALOG = {
  items: ITEMS,
  collections: ["All", "Aluminium", "Bamboo"],
  countWords: ["image", "images"],
};
