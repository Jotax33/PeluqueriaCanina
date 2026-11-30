import { crearElemento } from "./crearElemento.js";

export function Logo() {
  return crearElemento("img", {
    class: "logo",
    src: "assets/img/logo.png",
    alt: "Perruquería Canina Lanita",
    width: "640",
    height: "640",
  });
}
