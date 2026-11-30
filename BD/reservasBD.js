import { doc, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { db } from "./conexion.js";
import { HORAS, RESERVAS } from "./colecciones.js";

// Crea la reserva y marca la hora como ocupada en una sola operación.
// Devuelve false si la hora ya no está disponible.
export function guardarReserva(horaId, { nombreTutor, nombreMascota, telefono }) {
  const refHora = doc(db, HORAS, horaId);
  const refReserva = doc(db, RESERVAS, horaId);

  return runTransaction(db, async (transaccion) => {
    const hora = await transaccion.get(refHora);
    if (!hora.exists() || hora.data().estado !== "disponible") return false;

    transaccion.set(refReserva, {
      horaId, nombreTutor, nombreMascota, telefono, creadaEn: serverTimestamp(),
    });
    transaccion.update(refHora, { estado: "reservada" });
    return true;
  });
}
