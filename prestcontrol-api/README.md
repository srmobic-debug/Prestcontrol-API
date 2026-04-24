# Prestcontrol API

API REST para el Sistema de Gestión de Préstamos

## Instalación

```bash
npm install
```

## Configuración

Edita el archivo `.env`:

```
PORT=5001
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prestcontrol
DB_USER=postgres
DB_PASSWORD=postgres
CORS_ORIGIN=http://localhost:8000,http://31.97.83.191:8888
```

## Ejecutar

**Desarrollo:**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

## Endpoints

### Health Check
- `GET /api/health` - Verificar que la API está corriendo

### Clientes
- `GET /api/clientes` - Obtener todos los clientes
- `GET /api/clientes/:id` - Obtener cliente por ID
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente

### Préstamos
- `GET /api/prestamos` - Obtener todos los préstamos
- `GET /api/prestamos/:id` - Obtener préstamo por ID
- `GET /api/prestamos/cliente/:id_cliente` - Obtener préstamos de un cliente
- `POST /api/prestamos` - Crear préstamo
- `PUT /api/prestamos/:id` - Actualizar préstamo
- `DELETE /api/prestamos/:id` - Eliminar préstamo

### Cuotas
- `GET /api/cuotas` - Obtener todas las cuotas
- `GET /api/cuotas/:id` - Obtener cuota por ID
- `GET /api/cuotas/prestamo/:id_prestamo` - Obtener cuotas de un préstamo
- `GET /api/cuotas/estado/pendiente` - Obtener cuotas pendientes
- `POST /api/cuotas` - Crear cuota
- `PUT /api/cuotas/:id` - Actualizar cuota
- `DELETE /api/cuotas/:id` - Eliminar cuota

## En la VM

Después de instalar en tu servidor:

```bash
cd /var/www/prestcontrol-api
npm install
npm start
```

Para usar con PM2:
```bash
pm2 start server.js --name prestcontrol-api
```
