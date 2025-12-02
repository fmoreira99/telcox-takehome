# TelcoX Takehome

Proyecto con backend ligero en Flask y frontend Angular para autogestion de consumo. Incluye manejo de errores en UI y datos de ejemplo generados aleatoriamente en la API.

## Requisitos rapidos
- Backend: Python 3.11+ y pip.
- Frontend: Node 18+ y npm (se usa npm@11.5.2 en package-lock).

## Estructura
- `backend/`: API Flask que sirve datos de cliente, consumo actual e historial.
- `telcox-selfcare-frontend/`: Aplicacion Angular (standalone components) con pestanas de consumo, cliente, historial y pantalla de error.

## Backend (Flask)
1) Instalacion
```bash
cd backend
python -m venv venv
venv\\Scripts\\activate  # Windows
# source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
```

2) Ejecucion
```bash
python app.py
# Levanta en http://localhost:5000
```

3) Endpoints
- `GET /api/cliente` -> datos de cliente (nombre, linea, plan, renovacion, saldo).
- `GET /api/consumo` -> consumo actual (datos/minutos usados y de plan).
- `GET /api/historial` -> lista de historico de consumo (periodo, datos, minutos).
- `GET /` -> health check `{ "status": "Backend OK" }`.

Notas: Los valores se generan aleatoriamente en cada solicitud; se validan numeros no negativos.

## Frontend (Angular)
1) Instalacion
```bash
cd telcox-selfcare-frontend
npm install
```

2) Variables
- `src/environments/environment.ts` define `apiBaseUrl`, por defecto `http://localhost:5000`.

3) Desarrollo
```bash
npm start
# Abre en http://localhost:4200 apuntando al backend local
```

4) Build
```bash
npm run build
```

5) Pruebas rapidas
```bash
npm test
```

### Pruebas unitarias (frontend)
- Runner: Vitest/Jest integrado en Angular (`npm test`).
- Specs principales del modulo de consumo:
  - `src/app/features/consumption/services/consumption.service.spec.ts`
  - `src/app/features/consumption/consumption-dashboard/consumption-dashboard.spec.ts`
- Comandos utiles:
  - `npm test` (todas las pruebas)
  - `npm test -- --runInBand --include src/app/features/consumption/consumption-dashboard/consumption-dashboard.spec.ts`
- Requisitos previos: `npm install`. El backend es opcional para tests porque se usan `HttpClientTestingModule` y mocks.

## Funcionalidad principal de UI
- Consumo actual: muestra saldo y gauges de datos/minutos. Incluye reintento y validaciones de datos incompletos o no numericos.
- Cliente: ficha con datos principales y saldo, con reintento y validacion de campos obligatorios.
- Historial: tabla filtrable y ordenable por datos/minutos; valida estructura y muestra mensaje cuando no hay registros.
- Manejo de errores: toasts en cada vista ante fallos; rutas `error` y comodin que renderizan una pagina de error con mensaje configurable. Boton fijo "Probar pantalla de error" en la esquina superior derecha navega a la pantalla de prueba.

## Flujo sugerido
1) Arranca el backend (`python app.py`).
2) En otro terminal, arranca el frontend (`npm start`).
3) Navega por las pestanas; usa el boton "Probar pantalla de error" para ver la pagina de error de prueba.
