USE taskflow;
SHOW TABLES;

INSERT INTO tareas_tarea (titulo, descripcion, completada, fecha_creacion) VALUES
('Configurar entorno', 'Instalar Django y DRF', 1, '2026-06-01'),
('Crear modelo Tarea', 'Definir campos y migrar', 1, '2026-06-02'),
('Consumir API en Angular', 'Listar tareas en pantalla', 0, '2026-06-03');

SELECT * FROM tareas_tarea;