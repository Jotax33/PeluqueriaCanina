import { crearElemento } from "../atoms/crearElemento.js";
import { Aviso } from "../molecules/Aviso.js";
import { TarjetaDia } from "./TarjetaDia.js";

export function Agenda() {
  const nodo = crearElemento("section", { class: "agenda" });

  const mostrarMensaje = (mensaje) => nodo.replaceChildren(Aviso(mensaje));

  function mostrarDias(dias) {
    if (dias.length === 0) return mostrarMensaje("No hay horas publicadas para este mes.");
    nodo.replaceChildren(...dias.map(TarjetaDia));
  }

  return { nodo, mostrarDias, mostrarMensaje };
}
