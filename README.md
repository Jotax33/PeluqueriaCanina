# Agenda · Perruquería Canina Lanita

## Estructura
- `components/` atomic design (atoms, molecules, organisms, templates, pages)
- `css/` todos los estilos
- `services/` lógica
- `BD/` conexión y consultas a Firebase
- `firestore.rules` reglas de seguridad

## 1. Configurar Firebase (plan gratuito Spark)
1. Crea un proyecto en https://console.firebase.google.com
2. Agrega una app **Web** y copia sus datos en `BD/firebaseConfig.js`.
3. Crea la base de datos **Firestore** en modo producción.
4. En **Authentication** activa correo/contraseña, crea el usuario administrador y copia su UID.
5. En Firestore > **Reglas**, pega `firestore.rules` reemplazando `UID_DEL_ADMIN` y publica.

## 2. Colecciones

### horasDisponibles (ID del documento: `2026-12-05_10:00`)
| Campo  | Tipo   | Ejemplo      |
|--------|--------|--------------|
| hora   | string | "10:00" (formato 24 h) |
| dia    | number | 5            |
| mes    | number | 12           |
| anio   | number | 2026         |
| estado | string | "disponible" o "reservada" |

### reservas (ID del documento: el mismo de la hora)
| Campo         | Tipo      |
|---------------|-----------|
| horaId        | string    |
| nombreTutor   | string    |
| nombreMascota | string    |
| telefono      | string    |
| creadaEn      | timestamp |

Mientras no exista la app, crea las horas a mano en la consola. La colección
`reservas` se crea sola con la primera reserva.

Para anular una reserva: borra el documento en `reservas` y cambia el `estado`
de la hora a `disponible` (la app deberá hacer ambas cosas juntas).

## 3. Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Sube **el contenido** a la raíz del repositorio (`index.html` debe quedar en la raíz).
3. Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Probar en tu computador
`python3 -m http.server 8000` y abre http://localhost:8000
(abrir el HTML con doble clic no funciona porque usa módulos).

## Precios
Edítalos en `services/config.js`.
