import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

await Promise.all([
  loadFont({
    family: "Inter Variable",
    url: staticFile("fonts/inter-latin-variable.woff2"),
    weight: "100 900",
    format: "woff2",
  }),
  loadFont({
    family: "Inter Tight Variable",
    url: staticFile("fonts/inter-tight-latin-variable.woff2"),
    weight: "100 900",
    format: "woff2",
  }),
]);
