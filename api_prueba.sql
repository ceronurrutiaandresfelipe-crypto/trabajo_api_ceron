
-- PRODUCTOS

INSERT INTO productos (nombre, precio, descripcion) VALUES
('Teclado', 80000, 'Teclado mecanico'),
('Mouse', 45000, 'Mouse gamer'),
('Monitor', 650000, 'Monitor 24 pulgadas'),
('Audifonos', 120000, 'Audifonos USB'),
('Portatil', 2500000, 'Portatil para oficina');


-- PROVEEDORES

INSERT INTO proveedores (nombre, direccion, telefono) VALUES
('TecnoStore', 'Calle 10 #20-30', '3001112233'),
('CompuMax', 'Carrera 15 #40-20', '3002223344'),
('DigitalPro', 'Calle 50 #12-10', '3003334455');


-- PRODUCTOSXPROVEEDORES

INSERT INTO productosxproveedores
(fecha, preciototal, id_producto, id_proveedor) VALUES
('2026-11-20', 400000, 1, 1),
('2026-11-20', 225000, 2, 2),
('2026-11-21', 1300000, 3, 1),
('2026-11-22', 360000, 4, 3),
('2026-11-23', 5000000, 5, 2);


-- CONSULTAS

SELECT * FROM productos;
SELECT * FROM proveedores;
SELECT * FROM productosxproveedores;


select * from usuarios;
select * from productos;

UPDATE usuarios
SET password = '$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq'
WHERE correo IN (
    'adminprueba@gmail.com',
    'usuarioprueba@gmail.com',
    'invitadoprueba@gmail.com',
    'moderadorprueba@gmail.com',
    'editorprueba@gmail.com',
    'superprueba@gmail.com'
);


	SELECT
		id,
		correo,
		id_rol,
		LENGTH(password) AS longitud_password,
		LEFT(password, 7) AS tipo_cifrado
	FROM usuarios
	WHERE correo = 'adminprueba@gmail.com';


SELECT id, nombre, correo, id_rol
FROM usuarios
WHERE correo = 'adminprueba@gmail.com';
