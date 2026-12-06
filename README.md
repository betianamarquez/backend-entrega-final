# Entrega final - Backend Dockerizado

## Configuración
Crear `.env` en la raíz (junto a package.json):
```env
PORT=8080
MONGO_URL=mongodb+srv://USUARIO:CONTRASENA@CLUSTER/BASE
JWT_SECRET=una_clave_larga_y_privada
```
No subir `.env` al repositorio.

## Instalar y ejecutar
```bash
npm install
npm start
```

## Swagger
Con el servidor iniciado: http://localhost:8080/api/docs

## Tests funcionales
```bash
npm install
npm test
```
Los tests verifican alta de usuario y rechazo de email duplicado, aislando el servicio para no depender de MongoDB.

## Docker
## Imagen Docker en Docker Hub

Imagen publicada:
https://hub.docker.com/repository/docker/betmarquez133/backend-entrega-final/general

Para descargarla:

docker pull betmarquez133/backend-entrega-final:latest
```bash
docker compose up --build
```
API: http://localhost:8080 | Swagger: http://localhost:8080/api/docs

`MONGO_URL` debe apuntar a una instancia MongoDB accesible desde el contenedor.
