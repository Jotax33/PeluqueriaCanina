import { crearElemento } from "../atoms/crearElemento.js";
import { Logo } from "../atoms/Logo.js";

export function PlantillaBase({ cabecera = [], contenido }) {
  return crearElemento("div", { class: "plantilla" },
    crearElemento("header", { class: "plantilla__cabecera" }, Logo(), ...cabecera),
    crearElemento("main", { class: "plantilla__contenido" }, contenido),
    crearElemento("footer", { class: "plantilla__pie" }, "Perruquería Canina Lanita")
  );
}
