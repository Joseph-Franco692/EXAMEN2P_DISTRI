# Borrador para tu Informe en PDF

## Stack Tecnológico y Descripción
La aplicación es una API RESTful desarrollada con **Node.js** y **Express**, conectada a una base de datos **PostgreSQL** (Northwind). Se utiliza **Google Auth Library** para verificar el inicio de sesión y **jsonwebtoken** para emitir tokens de sesión. Los logs se manejan de forma centralizada con **Winston**.

## Estructura General del Proyecto
- `src/controllers/`: Controlan las rutas y respuestas HTTP.
- `src/services/`: Capa de lógica de negocio y comunicación con la BD.
- `src/middlewares/`: Manejadores de rutas intermedios (Auth Proxy, Error Handler).
- `src/db/`: Adaptador de la base de datos PostgreSQL.
- `src/utils/`: Utilidades como el logger.

## Principios SOLID Aplicados
1. **SRP (Single Responsibility Principle):** Hemos separado las rutas HTTP (`controllers`) de la lógica de negocio y queries SQL (`services`). Así, si cambia la BD, el controlador no se entera.
2. **DIP (Dependency Inversion Principle):** El archivo `db/index.js` actúa como un adaptador de base de datos que la aplicación consume, ocultando la implementación específica (`pg`).

## Patrón Utilizado: Proxy
El archivo `middlewares/authProxy.js` implementa el patrón **Proxy**. Actúa como un intermediario o barrera que intercepta todas las peticiones a las rutas protegidas (productos, compras). Verifica la validez del token JWT y si el token ha sido revocado (logout), permitiendo o denegando el paso al controlador real.

*(Nota: Deberás tomar capturas de pantalla de la página de login, de las peticiones en Postman, y de los logs generados en la carpeta `logs/` para incluirlas en tu PDF final)*
