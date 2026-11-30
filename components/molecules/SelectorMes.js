import { crearElemento } from "../atoms/crearElemento.js";
import { Boton } from "../atoms/Boton.js";

export function SelectorMes({ alAnterior, alSiguiente }) {
  const anterior = Boton({ texto: "‹", clase: "boton boton--secundario" });
  const siguiente = Boton({ texto: "›", clase: "boton boton--secundario" });
  const nombre = crearElemento("h2", { class: "selector-mes__nombre", "aria-live": "polite" });

  anterior.setAttribute("aria-label", "Mes anterior");
  siguiente.setAttribute("aria-label", "Mes siguiente");
  anterior.addEventListener("click", alAnterior);
  siguiente.addEventListener("click", alSiguiente);

  function actualizar({ titulo, hayAnterior, haySiguiente }) {
    nombre.textContent = titulo;
    anterior.disabled = !hayAnterior;
    siguiente.disabled = !haySiguiente;
  }

  const nodo = crearElemento("nav", { class: "selector-mes" }, anterior, nombre, siguiente);
  return { nodo, actualizar };
}
