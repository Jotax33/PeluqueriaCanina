import { estaConfigurado } from "../BD/conexion.js";
import { obtenerHora } from "../BD/horasBD.js";
import { guardarReserva } from "../BD/reservasBD.js";
import { esFutura, describirHorario } from "./calendarioService.js";

const NO_DISPONIBLE = "Esa hora no está disponible. Elige otra.";

const limpiarTexto = (texto = "") => texto.trim().replace(/\s+/g, " ");

function limpiar(datos) {
  return {
    nombreTutor: limpiarTexto(datos.nombreTutor),
    nombreMascota: limpiarTexto(datos.nombreMascota),
    telefono: (datos.telefono ?? "").replace(/[\s()-]/g, ""),
  };
}

function validar({ nombreTutor, nombreMascota, telefono }) {
  const errores = {};
  if (nombreTutor.length < 2 || nombreTutor.length > 60) errores.nombreTutor = "Ingresa tu nombre.";
  if (!/^\+?\d{8,15}$/.test(telefono)) errores.telefono = "Ingresa un teléfono válido.";
  if (nombreMascota.length < 1 || nombreMascota.length > 40) errores.nombreMascota = "Ingresa el nombre de tu mascota.";
  return errores;
}

export async function buscarHora(id) {
  if (!estaConfigurado) return { mensaje: "Falta configurar Firebase en BD/firebaseConfig.js." };
  if (!id) return { mensaje: NO_DISPONIBLE };

  try {
    const horario = await obtenerHora(id);
    if (!horario || horario.estado !== "disponible" || !esFutura(horario)) {
      return { mensaje: NO_DISPONIBLE };
    }
    return { hora: { id, descripcion: describirHorario(horario) } };
  } catch (error) {
    console.error(error);
    return { mensaje: "No pudimos cargar la hora. Intenta nuevamente." };
  }
}

export async function crearReserva(idHora, datos) {
  const reserva = limpiar(datos);
  const errores = validar(reserva);
  if (Object.keys(errores).length > 0) return { ok: false, errores };

  try {
    const guardada = await guardarReserva(idHora, reserva);
    return guardada ? { ok: true } : { ok: false, mensaje: NO_DISPONIBLE };
  } catch (error) {
    console.error(error);
    const mensaje = error.code === "permission-denied"
      ? "No se pudo reservar. Es posible que la hora ya esté ocupada."
      : "Hubo un problema de conexión. Intenta nuevamente.";
    return { ok: false, mensaje };
  }
}
