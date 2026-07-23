# Gridtor

Sistema web para el monitoreo y control de grupos electrógenos mediante ESP32.

## Tecnologías

### Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- JWT Authentication

### Frontend

- Astro
- React
- Tailwind CSS
- TypeScript

## Arquitectura

```
ESP32
    │
    │ HTTP / JSON
    ▼
Django REST API
    │
    ▼
PostgreSQL
    │
    ▼
Astro Dashboard
```

## Estructura del proyecto

```
GRIDTOR/
│
├── backend/
├── frontend/
├── simulator/
├── docs/
└── .github/
```

## Estado del proyecto

🚧 En desarrollo.