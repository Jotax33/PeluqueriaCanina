import { estaConfigurado } from "../BD/conexion.js";
import { escucharHoras } from "../BD/horasBD.js";
import { periodo, esFutura, aFecha, formatoHora, tituloDia } from "./calendarioService.js";
import { crearEnlaceReserva } from "./navegacionService.js";

function agruparPorDia(horas) {
  const dias = new Map();
  horas
    .filter(esFutura)
    .sort((a, b) => aFecha(a) - aFecha(b))
    .forEach((horario) => {
      if (!dias.has(horario.dia)) {
        dias.set(horario.dia, { titulo: tituloDia(horario), horas: [] });
      }
      dias.get(horario.dia).horas.push({
        etiqueta: formatoHora(horario.hora),
        ocupada: horario.estado !== "disponible",
        enlace: crearEnlaceReserva(horario.id),
      });
    });
  return [...dias.values()];
}

export function observarMes(desplazamiento, alActualizar, alFallar) {
  if (!estaConfigurado) {
    alFallar("Falta configurar Firebase en BD/firebaseConfig.js.");
    return () => {};
  }

  return escucharHoras(
    periodo(desplazamiento),
    (horas) => alActualizar(agruparPorDia(horas)),
    (error) => {
      console.error(error);
      alFallar("No pudimos cargar los horarios. Intenta nuevamente.");
    }
  );
}
