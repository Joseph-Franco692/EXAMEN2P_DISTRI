# Evaluación Práctica: Aplicación Distribuida

**Nombre del estudiante:** Joseph Franco
**Nombre del proyecto:** Dashboard Northwind (Autenticación y CRUD)
**Stack tecnológico:** Node.js, Express.js, Vanilla JavaScript (HTML/CSS), Google Auth Library, jsonwebtoken.
**Base de datos seleccionada:** PostgreSQL (Northwind)

## Instrucciones básicas de ejecución
1. Clonar el repositorio.
2. Abrir una terminal en la raíz del proyecto.
3. Ejecutar `npm install` para instalar las dependencias.
4. Configurar las variables de entorno en un archivo `.env` basándose en el `.env.example`.
5. Ejecutar `npm start` para levantar el servidor backend y el frontend.
6. Abrir el navegador en `http://localhost:3000` para acceder al Dashboard interactivo.

## Variables de entorno requeridas
- Credenciales de base de datos: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT`
- Puerto del servidor: `PORT`
- Autenticación Google: `GOOGLE_CLIENT_ID`
- Configuración JWT: `JWT_SECRET`, `JWT_EXPIRES_IN`
