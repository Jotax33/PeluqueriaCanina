export function crearEnlaceReserva(idHora) {
  return `reserva.html?${new URLSearchParams({ hora: idHora })}`;
}

export function leerIdHora() {
  const id = new URLSearchParams(window.location.search).get("hora");
  return id && !id.includes("/") ? id : null;
}
