# Proyecto Examen Distribuidas - 2P

**Estudiante:** [Tu Nombre Aquí]
**Nombre del Proyecto:** Aplicación Distribuida Northwind - CRUD de Productos y Compra
**Stack Tecnológico:** Node.js, Express, PostgreSQL, Google OAuth, JWT, Winston, HTML/CSS/JavaScript.
**Base de Datos Seleccionada:** Northwind (PostgreSQL)

## Instrucciones básicas de ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Configurar variables de entorno:
   - Copia `.env.example` a `.env`.
   - Completa las credenciales de la base de datos y el `GOOGLE_CLIENT_ID`.

3. Iniciar el servidor:
   ```bash
   npm start
   ```

4. Probar la aplicación:
   - Abre `http://localhost:3000` en el navegador.
   - Inicia sesión con Google.
   - Usa la interfaz para listar productos y simular una compra.

5. Postman:
   - Importa `postman_collection.json`.
   - Asegúrate de establecer la variable `jwt_token` con el token devuelto en `auth/google`.

## Variables de entorno requeridas

- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`
- `PORT`
- `GOOGLE_CLIENT_ID`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
