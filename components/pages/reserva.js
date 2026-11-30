import { PlantillaBase } from "../templates/PlantillaBase.js";
import { FormularioReserva } from "../organisms/FormularioReserva.js";
import { Aviso } from "../molecules/Aviso.js";
import { leerIdHora } from "../../services/navegacionService.js";
import { buscarHora, crearReserva } from "../../services/reservaService.js";

const contenedor = Aviso("Cargando la hora…");
document.querySelector("#app").append(PlantillaBase({ contenido: contenedor }));

async function iniciar() {
  const { hora, mensaje } = await buscarHora(leerIdHora());
  if (!hora) {
    contenedor.replaceWith(Aviso(mensaje, { conVolver: true }));
    return;
  }

  const formulario = FormularioReserva({
    resumen: hora.descripcion,
    alEnviar: async (datos) => {
      formulario.mostrarErrores();
      formulario.bloquear(true);
      const resultado = await crearReserva(hora.id, datos);

      if (resultado.ok) {
        const exito = `¡Listo! Tu hora quedó reservada: ${hora.descripcion}.`;
        formulario.nodo.replaceWith(Aviso(exito, { conVolver: true }));
        return;
      }
      formulario.bloquear(false);
      formulario.mostrarErrores(resultado.errores, resultado.mensaje);
    },
  });
  contenedor.replaceWith(formulario.nodo);
}

iniciar();
