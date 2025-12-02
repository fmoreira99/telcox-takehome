# TelcoX – Docker

Requisitos:
- Docker y Docker Compose instalados

Arranque completo (construye imágenes si no existen):
```bash
docker compose up --build
```

Servicios publicados:
- Backend Flask: http://localhost:5000
- Frontend Angular: http://localhost:8080

Notas:
- El frontend se construye con `API_BASE_URL` apuntando a `http://backend:5000` para llamar al servicio Flask dentro de la red interna de Docker. Si necesitas otro endpoint, ajusta el valor en `docker-compose.yml` (`frontend.build.args.API_BASE_URL`) y vuelve a construir.
