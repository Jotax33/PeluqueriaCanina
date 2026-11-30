import { PlantillaBase } from "../templates/PlantillaBase.js";
import { ListaPrecios } from "../organisms/ListaPrecios.js";
import { Agenda } from "../organisms/Agenda.js";
import { SelectorMes } from "../molecules/SelectorMes.js";
import { PRECIOS } from "../../services/config.js";
import { infoMes } from "../../services/calendarioService.js";
import { observarMes } from "../../services/agendaService.js";

let mes = 0;
let detener = () => {};

const agenda = Agenda();
const selector = SelectorMes({
  alAnterior: () => mostrarMes(mes - 1),
  alSiguiente: () => mostrarMes(mes + 1),
});

document.querySelector("#app").append(
  PlantillaBase({ cabecera: [ListaPrecios(PRECIOS), selector.nodo], contenido: agenda.nodo })
);

function mostrarMes(nuevoMes) {
  mes = nuevoMes;
  detener();
  selector.actualizar(infoMes(mes));
  agenda.mostrarMensaje("Cargando horarios…");
  detener = observarMes(mes, agenda.mostrarDias, agenda.mostrarMensaje);
}

mostrarMes(0);
