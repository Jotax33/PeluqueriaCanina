import { crearElemento } from "./crearElemento.js";

export function Input(atributos) {
  return crearElemento("input", { class: "input", ...atributos });
}
