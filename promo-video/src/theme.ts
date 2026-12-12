import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Montserrat (variable, 100–900) is bundled locally in public/fonts so rendering works offline.
export const fontFamily = "Montserrat";

const subsets = [
  {
    file: "montserrat-latin.woff2",
    range:
      "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  },
  {
    file: "montserrat-latin-ext.woff2",
    range:
      "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
  },
  {
    file: "montserrat-cyrillic.woff2",
    range: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
  },
];

for (const s of subsets) {
  loadFont({
    family: fontFamily,
    url: staticFile(`fonts/${s.file}`),
    weight: "100 900",
    unicodeRange: s.range,
  });
}

export const fmt = (n: number) =>
  Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
