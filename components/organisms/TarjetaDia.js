import { crearElemento } from "../atoms/crearElemento.js";
import { FilaHora } from "../molecules/FilaHora.js";

export function TarjetaDia({ titulo, horas }) {
  return crearElemento("article", { class: "tarjeta-dia" },
    crearElemento("h3", { class: "tarjeta-dia__titulo" }, titulo),
    crearElemento("ul", {}, ...horas.map(FilaHora))
  );
}
