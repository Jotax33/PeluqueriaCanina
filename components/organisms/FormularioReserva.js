import { crearElemento } from "../atoms/crearElemento.js";
import { Boton, EnlaceBoton } from "../atoms/Boton.js";
import { CampoFormulario } from "../molecules/CampoFormulario.js";

export function FormularioReserva({ resumen, alEnviar }) {
  const campos = {
    nombreTutor: CampoFormulario({ nombre: "nombreTutor", etiqueta: "Nombre tutor", autocomplete: "name", maxlength: "60" }),
    telefono: CampoFormulario({ nombre: "telefono", etiqueta: "Teléfono", type: "tel", autocomplete: "tel", placeholder: "+56 9 1234 5678", maxlength: "20" }),
    nombreMascota: CampoFormulario({ nombre: "nombreMascota", etiqueta: "Nombre mascota", maxlength: "40" }),
  };
  const errorGeneral = crearElemento("p", { class: "formulario__error", role: "alert" });
  const boton = Boton({ texto: "Reservar", tipo: "submit" });

  const nodo = crearElemento("form", { class: "formulario", novalidate: "" },
    crearElemento("div", { class: "formulario__datos" },
      crearElemento("h1", {}, "Datos de reserva"),
      crearElemento("p", { class: "formulario__resumen" }, resumen),
      crearElemento("div", { class: "formulario__campos" }, ...Object.values(campos).map((c) => c.nodo))
    ),
    errorGeneral,
    boton,
    EnlaceBoton({ texto: "Volver", destino: "index.html", clase: "boton boton--secundario" })
  );

  nodo.addEventListener("submit", (evento) => {
    evento.preventDefault();
    alEnviar(Object.fromEntries(new FormData(nodo)));
  });

  function bloquear(activo) {
    boton.disabled = activo;
    boton.textContent = activo ? "Reservando…" : "Reservar";
  }

  function mostrarErrores(errores = {}, mensaje = "") {
    Object.entries(campos).forEach(([nombre, campo]) => campo.mostrarError(errores[nombre]));
    errorGeneral.textContent = mensaje;
  }

  return { nodo, bloquear, mostrarErrores };
}
