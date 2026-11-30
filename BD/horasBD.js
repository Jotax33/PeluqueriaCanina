import {
  collection, doc, query, where, onSnapshot, getDocFromServer,
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { db } from "./conexion.js";
import { HORAS } from "./colecciones.js";

export function escucharHoras({ anio, mes }, alCambiar, alFallar) {
  const consulta = query(collection(db, HORAS), where("anio", "==", anio), where("mes", "==", mes));

  return onSnapshot(consulta, { includeMetadataChanges: true }, (resultado) => {
    // Espera al servidor para no mostrar como libre una hora ya ocupada
    if (resultado.metadata.fromCache) return;
    alCambiar(resultado.docs.map((d) => ({ id: d.id, ...d.data() })));
  }, alFallar);
}

export async function obtenerHora(id) {
  const documento = await getDocFromServer(doc(db, HORAS, id));
  return documento.exists() ? { id: documento.id, ...documento.data() } : null;
}
