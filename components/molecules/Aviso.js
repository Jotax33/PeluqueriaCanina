import { crearElemento } from "../atoms/crearElemento.js";
import { EnlaceBoton } from "../atoms/Boton.js";

export function Aviso(mensaje, { conVolver = false } = {}) {
  const nodo = crearElemento("div", { class: "aviso", role: "status" },
    crearElemento("p", {}, mensaje)
  );
  if (conVolver) nodo.append(EnlaceBoton({ texto: "Volver a la agenda", destino: "index.html" }));
  return nodo;
}
