# TaskFlow

Sistema simple de gestión de tareas. Backend en Django REST Framework con MySQL y frontend en Angular que consume la API.

### Alumna: María Florencia Lorenzati

### Módulo Programador Web: Programación II -Programador Web II - Desarrollo de Software

## Tecnologías

- Backend: Django REST Framework
- Frontend: Angular
- Base de datos: MySQL

## Backend

1. Crear la base en MySQL: `taskflow`
2. Crear el entorno virtual:

```
cd backend
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
```

3. Copiar `.env.modelo`, crear el archivo `.env` y completar usuario y contraseña de MySQL.
4. Migrar y cargar los datos de ejemplo:

```
python manage.py migrate
```

Después ejecutar `database/taskflow.sql` en MySQL. 5. Levantar el servidor:

```
python manage.py runserver
```

La API queda en `http://localhost:8000/api/tareas/`

## Frontend

```
cd frontend/tarea-app
npm install
ng serve
```

La aplicación queda en `http://localhost:4200`.

## Gestión del proyecto

Ver la Wiki del repo para la respuesta al apartado 4: https://github.com/florlorenzati/taskflow/wiki
