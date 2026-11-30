import { crearElemento } from "../atoms/crearElemento.js";
import { EnlaceBoton } from "../atoms/Boton.js";

export function FilaHora({ etiqueta, ocupada, enlace }) {
  const accion = ocupada
    ? crearElemento("span", { class: "fila-hora__estado" }, "Ocupada")
    : EnlaceBoton({ texto: "Reservar", destino: enlace });

  return crearElemento("li", { class: ocupada ? "fila-hora fila-hora--ocupada" : "fila-hora" },
    crearElemento("span", { class: "fila-hora__hora" }, etiqueta),
    accion
  );
}
