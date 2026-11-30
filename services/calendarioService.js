import { MESES_VISIBLES } from "./config.js";

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);
const formatear = (fecha, opciones) => capitalizar(new Intl.DateTimeFormat("es-CL", opciones).format(fecha));

function primerDia(desplazamiento) {
  const hoy = new Date();
  return new Date(hoy.getFullYear(), hoy.getMonth() + desplazamiento, 1);
}

export function aFecha({ anio, mes, dia, hora }) {
  const [h, m] = hora.split(":").map(Number);
  return new Date(anio, mes - 1, dia, h, m);
}

export const esFutura = (horario) => aFecha(horario) > new Date();

export function periodo(desplazamiento) {
  const fecha = primerDia(desplazamiento);
  return { anio: fecha.getFullYear(), mes: fecha.getMonth() + 1 };
}

export function infoMes(desplazamiento) {
  return {
    titulo: formatear(primerDia(desplazamiento), { month: "long", year: "numeric" }),
    hayAnterior: desplazamiento > 0,
    haySiguiente: desplazamiento < MESES_VISIBLES - 1,
  };
}

export function formatoHora(hora) {
  const [h, m] = hora.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

export function tituloDia(horario) {
  return `${formatear(aFecha(horario), { weekday: "long" })} ${horario.dia}`;
}

export function describirHorario(horario) {
  const dia = formatear(aFecha(horario), { weekday: "long", day: "numeric", month: "long" });
  return `${dia}, ${formatoHora(horario.hora)}`;
}
