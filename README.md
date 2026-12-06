# Entrega final - Backend Dockerizado

## Configuración

Crear un archivo `.env` en la raíz del proyecto (junto a `package.json`):

```env
PORT=8080
MONGO_URL=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/BASE
JWT_SECRET=una_clave_larga_y_privada
```

**Importante:** No subir el archivo `.env` al repositorio. Contiene información privada y credenciales de conexión.

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
npm start
```

La API estará disponible en:

http://localhost:8080

## Documentación Swagger

La documentación de la API está disponible mediante Swagger UI:

http://localhost:8080/api/docs

Se documenta el módulo **Users**, incluyendo sus endpoints y respuestas.

## Tests funcionales

Para ejecutar todos los tests:

```bash
npm test
```

Los tests funcionales verifican los módulos Users y Adoptions.

**Users:**
- Creación correcta de un usuario.
- Rechazo de registro con email duplicado.

**Adoptions:**
- Obtención de mascotas adoptadas.
- Manejo de errores al consultar adopciones.
- Validación de identificadores inválidos.
- Validación de usuario inexistente.
- Validación de mascota inexistente.
- Rechazo de mascotas que ya fueron adoptadas.
- Adopción exitosa de una mascota.

**Resultado:** 9 tests aprobados, 0 fallidos.

Los tests utilizan servicios y modelos aislados para evitar depender de una conexión real a MongoDB durante su ejecución.

## Docker

### Imagen publicada en Docker Hub

La imagen del proyecto se encuentra publicada en Docker Hub:

https://hub.docker.com/repository/docker/betmarquez133/backend-entrega-final/general

### Descargar la imagen

```bash
docker pull betmarquez133/backend-entrega-final:latest
```

### Ejecutar el contenedor

Con el archivo `.env` configurado en la raíz del proyecto:

```bash
docker run -p 8080:8080 --env-file .env betmarquez133/backend-entrega-final:latest
```

También se puede construir y ejecutar el proyecto mediante Docker Compose:

```bash
docker compose up --build
```

La variable `MONGO_URL` debe apuntar a una instancia de MongoDB accesible desde el contenedor.

### Acceso a la aplicación

- **API:** http://localhost:8080
- **Swagger:** http://localhost:8080/api/docs
- **Health check:** http://localhost:8080/health

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Swagger
- Supertest
- Node.js Test Runner
- Docker
- GitHub Actions
- Docker Hub

## Repositorio

Código fuente del proyecto:

https://github.com/betianamarquez/backend-entrega-final

## Autora

Betiana Marquez
