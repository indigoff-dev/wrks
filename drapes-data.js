// Catalog data comes from wrks.design/drapes.html: each fabric's room photos and swatches, in site order.
const drape = (group, collection, name, img, room) => ({
  id: `${group}-${name}`.toLowerCase().replace(/\s+/g, "-"),
  group, collection, name, img, room,
  tone: /Dark Gray|Rust/.test(name) ? "Dark" : "Light",
});

const ITEMS = [
  drape("Reid", "Sheer", "White", "white-fraser.webp", "Fraser-White-C015Set-157_001-1.webp"),
  drape("Reid", "Sheer", "White Pearl", "white-pearl-fraser.webp", "Fraser-White-Pearl-C015Set-157_001-1.webp"),
  drape("Reid", "Sheer", "Bone", "bine-fraser.webp", "Fraser-Bone-C015Set-157_001-1.webp"),
  drape("Reid", "Sheer", "Light Gray", "light-gray-fraser.webp", "Fraser-Light-Gray-C015Set-157_001-1.webp"),

  drape("Thomson", "Sheer", "White", "white-ross.webp", "Ross-White-C012Set-154_001-1.webp"),
  drape("Thomson", "Sheer", "White Pearl", "withe-pearl-ross.webp", "Ross-White-Pearl-C012Set-154_001-1.webp"),
  drape("Thomson", "Sheer", "Sand", "sand-ross.webp", "Ross-Sand-C012Set-154_001-1.webp"),
  drape("Thomson", "Sheer", "Light Gray", "light-grey-ross.webp", "Ross-Light-Gray-C012Set-154_001-1.webp"),

  drape("Walker", "Sheer", "White", "WHITE-11.webp", "Walker-White-C016Set-158_001-1.webp"),
  drape("Walker", "Sheer", "White Pearl", "WHITE_PEARL-5.webp", "Walker-White-Pearl-C016Set-158_001-1.webp"),
  drape("Walker", "Sheer", "Linen", "LINEN-2.webp", "Walker-Linen-C016Set-158_001-1.webp"),
  drape("Walker", "Sheer", "Sand", "SAND-2.webp", "Walker-Sand-C016Set-158_001-1.webp"),
  drape("Walker", "Sheer", "Light Gray", "LIGHT_GRAY-6.webp", "Walker-Light-Gray-C016Set-158_001-1.webp"),
  drape("Walker", "Sheer", "Dark Gray", "DARK_GRAY-4.webp", "Walker-Dark-Gray-C016Set-158_001-1.webp"),

  drape("Clark", "Sheer", "White", "WHITE-10.webp", "Grant-White-C011Set-153_001-1.webp"),
  drape("Clark", "Sheer", "White Pearl", "WHITE_PEARL-4.webp", "Grant-White-Pearl-C011Set-153_001-2.webp"),
  drape("Clark", "Sheer", "Linen", "LINEN-1.webp", "Grant-Linen-C011Set-153_001-1.webp"),
  drape("Clark", "Sheer", "Rust", "RUST-2.webp", "Grant-Rust-C011Set-153_001-1.webp"),
  drape("Clark", "Sheer", "Light Gray", "IMG_3122-1.webp", "Grant-Light-Gray-C011Set-153_001-1.webp"),
  drape("Clark", "Sheer", "Dark Gray", "IMG_3120-1.webp", "Grant-Dark-Gray-C011Set-153_001-1.webp"),

  drape("Willson", "Dimout", "White", "WHITE-7.webp", "Murray-Whithe.webp"),
  drape("Willson", "Dimout", "White Pearl", "IMG_3151-1.webp", "Murray-Whithe-Pearl.webp"),
  drape("Willson", "Dimout", "Sand", "SAND-1.webp", "Murray-Sand.webp"),
  drape("Willson", "Dimout", "Rust", "RUST-1.webp", "Murray-Rust.webp"),
  drape("Willson", "Dimout", "Light Gray", "LIGHT_GRAY-3.webp", "Murray-Light-Gray.webp"),
  drape("Willson", "Dimout", "Dark Gray", "DARK_GRAY-3.webp", "Murray-Dark-Gray.webp"),

  drape("Paterson", "Blackout", "White", "IMG_3159-1.webp", "Hamilton-White-C014Set-156_001-1.webp"),
  drape("Paterson", "Blackout", "White Pearl", "IMG_3174-1.webp", "Hamilton-White-Pearl-C014Set-156_001-1.webp"),
  drape("Paterson", "Blackout", "Light Gray", "IMG_3152-1.webp", "Hamilton-Light-Gray-C014Set-156_001-1.webp"),
  drape("Paterson", "Blackout", "Cream", "IMG_1064-1.webp", "Hamilton-Cream-C014Set-156_001-1.webp"),
];

const CATALOG = {
  items: ITEMS,
  collections: ["All", "Sheer", "Dimout", "Blackout"],
  groupNotes: { Reid: "Sheer", Thomson: "Sheer", Walker: "Sheer", Clark: "Sheer", Willson: "Dimout", Paterson: "Blackout" },
  detailNote: (item) => item.collection,
};
