import { crearElemento } from "../atoms/crearElemento.js";

export function ListaPrecios(precios) {
  const items = precios.map(({ servicio, valor }) =>
    crearElemento("li", { class: "precios__item" },
      crearElemento("span", {}, servicio),
      crearElemento("strong", {}, valor)
    )
  );
  return crearElemento("section", { class: "precios" },
    crearElemento("h2", {}, "Precios"),
    crearElemento("ul", {}, ...items)
  );
}
