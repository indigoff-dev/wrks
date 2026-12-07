// Catalog data comes from wrks.design/shades.html.
// Blackout Standard colors follow the image files, because the live labels do not match them.

const color = (group, collection, name, img, room, tone) =>
  ({ id: `${group}-${name}`.toLowerCase().replace(/\s+/g, "-"), group, collection, name, img, room, tone });

const named = (group, collection, pairs) =>
  pairs.map(([name, img]) => color(group, collection, name, img, null, null));

const ITEMS = [
  color("Sunscreen", "Sunscreen", "White", "white.webp", "SunScreen-1-White-001Set-082_007-1.webp", "Light"),
  color("Sunscreen", "Sunscreen", "White Pearl", "white-pearl.webp", "SunScreen-3-White-Pearl-003Set-119_009-1.jpg", "Light"),
  color("Sunscreen", "Sunscreen", "White Linen", "white-linen.webp", "SunScreen-5-White-Linen-004Set-084_001-1.webp", "Light"),
  color("Sunscreen", "Sunscreen", "Linen", "linen.webp", "SunScreen-10-Linen-002Set-092_006-1.jpg", "Light"),
  color("Sunscreen", "Sunscreen", "Gray Black", "gray-black.webp", "SunScreen-1-Gray-Black-001Set-082_007-1.webp", "Dark"),
  color("Sunscreen", "Sunscreen", "Dark Gray", "dark-gray.webp", "SunScreen-3-Dark-Gray-003Set-119_009---copia-1.jpg", "Dark"),
  color("Sunscreen", "Sunscreen", "Black", "black.webp", "SunScreen-5-Black004Set-084_001-1.webp", "Dark"),

  color("Blackout Standard", "Blackout", "White", "WHITE-4.webp", "BlackOut-Standard-White-001Set-133_002.webp", "Light"),
  color("Blackout Standard", "Blackout", "Light Gray", "LLIGHT_GRAY-3.webp", "BlackOut-Standard-Light-gray-001Set-133_002.jpg", "Light"),
  color("Blackout Standard", "Blackout", "Ivory", "IVORY-4.webp", "BlackOut-Standard-Ivory-001Set-133_002.webp", "Light"),
  color("Blackout Standard", "Blackout", "Dark Gray", "DARK_GRAY-2.webp", "BlackOut-Standard-Dark-gray-001Set-133_002-1.webp", "Dark"),
  color("Blackout Standard", "Blackout", "Black", "DARK-2.webp", "BlackOut-Standard-Black-001Set-133_002.webp", "Dark"),

  color("Blackout Basic", "Blackout", "White", "B_WHITE-3.webp", "BlackOut-Basic-White-001Set-141_001-2.webp", "Light"),
  color("Blackout Basic", "Blackout", "Light Gray", "B_LIGHT_GRAY-2.webp", "BlackOut-Basic-Light-Gray-001Set-141_001-1.webp", "Light"),
  color("Blackout Basic", "Blackout", "Ivory", "B_IVORY-2.webp", "BlackOut-Basic-Ivory-001Set-141_001-1.webp", "Light"),
  color("Blackout Basic", "Blackout", "Dark Gray", "B_DARK_GRAY-2.webp", "BlackOut-Basic-Dark-Gray-001Set-141_001-1.webp", "Dark"),
  color("Blackout Basic", "Blackout", "Chocolate", "B_CHOCOLATE-2.webp", "BlackOut-Basic-Chocolate-001Set-141_001-1.webp", "Dark"),
  color("Blackout Basic", "Blackout", "Black", "DARK-2.webp", "BlackOut-Basic-Black-001Set-141_001-1.webp", "Dark"),

  color("Blackout Premium", "Blackout", "White", "WHITE-6.jpg", "BlackOut-Premium-White-001Set-142_001-1.webp", "Light"),
  color("Blackout Premium", "Blackout", "Light Gray", "LIGHT_GRAY-2.jpg", "BlackOut-Premium-Light-Gray-001Set-142_001-3.webp", "Light"),
  color("Blackout Premium", "Blackout", "Ivory", "IVORY-6.jpg", "BlackOut-Premium-Ivory-001Set-142_001-1.webp", "Light"),
  color("Blackout Premium", "Blackout", "Dark Gray", "DRAK_GRAY-2.jpg", "BlackOut-Premium-Dark-Gray-001Set-142_001-1.webp", "Dark"),
  color("Blackout Premium", "Blackout", "Black", "BLACK-2.webp", "BlackOut-Premium-Black-001Set-142_001-1.webp", "Dark"),

  color("Dimout Through", "Blackout", "White", "white-2.webp", "Block-Through-White-001Set-131_004-1.jpg", "Light"),
  color("Dimout Through", "Blackout", "Light Gray", "light_gray-2.webp", "Block-Through-Light-Gray-001Set-131_004-1.jpg", "Light"),
  color("Dimout Through", "Blackout", "Ivory", "ivory-2.webp", "Block-Through-IIvory-001Set-131_004-1.jpg", "Light"),
  color("Dimout Through", "Blackout", "Black", "black-2_1.webp", "Block-Through-Black-001Set-131_004-2.webp", "Dark"),

  ...named("Performance", "Performance", [
    ["Galatea", "1-3.jpg"], ["Astrid", "2-4.jpg"], ["Kámala", "3-3.webp"], ["Syna", "4-6.webp"],
    ["Dak", "5-2.jpg"], ["Artemis", "6-2.webp"], ["Isak", "1-4.jpg"], ["Oda", "2-3.jpg"],
    ["Alex", "3-4.jpg"], ["Akon", "AKON_editada-2.jpg"], ["Jens", "JENS_editada-2.jpg"], ["Valder", "VALDER_editada-2.jpg"],
    ["Ake", "AKE-2.jpg"], ["Asa", "ASA--2.jpg"], ["Loki", "LOKI--2.jpg"], ["Nanna", "NANNA--2.jpg"],
    ["Simon", "SIMON--2.jpg"], ["Torben", "TORBEN--2.jpg"], ["Búri", "BURI--2.webp"], ["Nott", "NOTT--2.webp"],
    ["Saga", "SAGA--2.webp"], ["Vorr", "VORR--2.webp"],
  ]),

  ...named("Design Fabrics", "Design fabrics", [
    ["Viker", "viker-1.jpg"], ["Decker", "decker-1.jpg"], ["March", "march-1.jpg"], ["Phoenix", "phoenix-1.jpg"],
    ["East", "WhatsApp-Image-2023-01-23-at-13.19-8.jpg"], ["Tatum", "WhatsApp-Image-2023-01-23-at-13.19-9.jpg"],
    ["Reven", "WhatsApp-Image-2023-01-23-at-13.19-5.jpg"], ["Zane", "WhatsApp-Image-2023-01-23-at-13.19-6.jpg"],
    ["Bliss", "bliss-2.webp"], ["Miller", "MILLER.webp"], ["Archer", "WhatsApp-Image-2023-01-23-at-13.19-7.jpg"],
    ["Minx", "WhatsApp-Image-2023-01-23-at-13.19-3.jpg"], ["Adams", "adams.webp"], ["North", "NORTH.webp"],
    ["Grant", "grant-1.webp"], ["Chase", "chase-1.jpg"], ["Clark", "clark-1.jpg"], ["Bloom", "bloom-1.jpg"],
    ["Scott", "scott-1.jpg"], ["Palmer", "palmer-1.jpg"], ["Quake", "quake-1.jpg"], ["Lee", "lee-1.jpg"], ["Gunn", "gunn-1.jpg"],
  ]),
];

const CATALOG = {
  items: ITEMS,
  collections: ["All", "Sunscreen", "Blackout", "Performance", "Design fabrics"],
  groupNotes: { Sunscreen: "1%, 3%, 5% and 10% openness factor", Performance: "White, Silver, Graphite and Onix" },
  noTone: ["Performance", "Design fabrics"],
  detailNote: (item) => (item.group === "Sunscreen" ? "1%, 3%, 5% and 10% openness factor" : ""),
};
