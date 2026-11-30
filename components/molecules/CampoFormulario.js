import { crearElemento } from "../atoms/crearElemento.js";
import { Input } from "../atoms/Input.js";

export function CampoFormulario({ nombre, etiqueta, ...atributos }) {
  const input = Input({ id: nombre, name: nombre, required: "", ...atributos });
  const error = crearElemento("span", { class: "campo__error", "aria-live": "polite" });
  const nodo = crearElemento("div", { class: "campo" },
    crearElemento("label", { class: "campo__etiqueta", for: nombre }, etiqueta),
    input,
    error
  );

  function mostrarError(mensaje = "") {
    error.textContent = mensaje;
    input.setAttribute("aria-invalid", String(Boolean(mensaje)));
  }

  return { nodo, mostrarError };
}
