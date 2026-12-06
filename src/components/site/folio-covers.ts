import sheetA from "@/assets/folio/covers-a.webp";
import sheetB from "@/assets/folio/covers-b.webp";

export const sheetWidth = 2336;
export const sheetHeight = 1744;

const sheets = [
  {
    image: sheetA,
    columns: [
      [6, 386],
      [401, 376],
      [787, 377],
      [1175, 379],
      [1564, 377],
      [1949, 383],
    ],
    rows: [
      [0, 575],
      [583, 573],
      [1164, 578],
    ],
    colors: [
      "#2c4f63",
      "#195433",
      "#c62420",
      "#f4f3ef",
      "#2d86cf",
      "#f7d547",
      "#494e68",
      "#f2ecde",
      "#7893a3",
      "#0c0b0b",
      "#ddd0c1",
      "#013eb0",
      "#f2f1ed",
      "#0a291c",
      "#c61111",
      "#7f7263",
      "#ae4716",
      "#021f42",
    ],
  },
  {
    image: sheetB,
    columns: [
      [3, 383],
      [394, 381],
      [784, 381],
      [1172, 381],
      [1562, 381],
      [1952, 382],
    ],
    rows: [
      [2, 574],
      [586, 572],
      [1167, 574],
    ],
    colors: [
      "#d1cd8c",
      "#000621",
      "#b8acd3",
      "#e6bd7e",
      "#076368",
      "#ad8357",
      "#cfa94d",
      "#497f9d",
      "#02878a",
      "#170402",
      "#09150b",
      "#f57664",
      "#f3f3f3",
      "#2a2929",
      "#3fb1b9",
      "#6b1405",
      "#ceba9f",
      "#1c565e",
    ],
  },
];

export const sheetImages = sheets.map(({ image }) => image);

const order = [
  0, 22, 5, 30, 9, 13, 26, 2, 19, 11, 33, 7, 15, 24, 4, 28, 17, 21, 1, 31, 14, 8, 25, 35, 3, 18, 10,
  29, 16, 23, 6, 34,
];

export const covers = order.map((index) => {
  const sheetIndex = Math.floor(index / 18);
  const cell = index % 18;
  const sheet = sheets[sheetIndex];
  const [x, width] = sheet.columns[cell % 6];
  const [y, height] = sheet.rows[Math.floor(cell / 6)];

  return {
    sheetIndex,
    color: sheet.colors[cell],
    x: x + 3,
    y: y + 3,
    width: width - 6,
    height: height - 6,
  };
});
