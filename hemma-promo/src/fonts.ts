import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

await Promise.all([
  loadFont({
    family: "Lora",
    url: staticFile("fonts/lora.woff2"),
    weight: "400 700",
    format: "woff2",
  }),
  loadFont({
    family: "Lora",
    url: staticFile("fonts/lora-italic.woff2"),
    weight: "400 700",
    style: "italic",
    format: "woff2",
  }),
  loadFont({
    family: "Manrope",
    url: staticFile("fonts/manrope.woff2"),
    weight: "400 800",
    format: "woff2",
  }),
]);
