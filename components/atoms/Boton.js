import { crearElemento } from "./crearElemento.js";

export function Boton({ texto, tipo = "button", clase = "boton" }) {
  return crearElemento("button", { type: tipo, class: clase }, texto);
}

export function EnlaceBoton({ texto, destino, clase = "boton" }) {
  return crearElemento("a", { href: destino, class: clase }, texto);
}
