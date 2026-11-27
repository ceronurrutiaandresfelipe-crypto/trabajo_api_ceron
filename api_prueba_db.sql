-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: api_prueba
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'Teclado',80000.00,'Teclado mecanico'),(2,'Mouse',45000.00,'Mouse gamer'),(3,'Monitor',650000.00,'Monitor 24 pulgadas'),(4,'Audifonos',120000.00,'Audifonos USB'),(5,'Portatil',2500000.00,'Portatil para oficina'),(6,'Teclado RGB',95000.00,'Teclado mecanico gamer'),(7,'Producto de prueba',150000.00,'Prueba de permisos del administrador');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productosxproveedores`
--

DROP TABLE IF EXISTS `productosxproveedores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productosxproveedores` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fecha` date NOT NULL,
  `preciototal` decimal(10,2) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `id_proveedor` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `id_producto` (`id_producto`),
  KEY `id_proveedor` (`id_proveedor`),
  CONSTRAINT `productosxproveedores_ibfk_1` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id`),
  CONSTRAINT `productosxproveedores_ibfk_2` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productosxproveedores`
--

LOCK TABLES `productosxproveedores` WRITE;
/*!40000 ALTER TABLE `productosxproveedores` DISABLE KEYS */;
INSERT INTO `productosxproveedores` VALUES (1,'2026-11-20',400000.00,1,1),(2,'2026-11-20',225000.00,2,2),(3,'2026-11-21',1300000.00,3,1),(4,'2026-11-22',360000.00,4,3),(5,'2026-11-23',5000000.00,5,2);
/*!40000 ALTER TABLE `productosxproveedores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `proveedores`
--

DROP TABLE IF EXISTS `proveedores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `proveedores` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `direccion` varchar(150) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `proveedores`
--

LOCK TABLES `proveedores` WRITE;
/*!40000 ALTER TABLE `proveedores` DISABLE KEYS */;
INSERT INTO `proveedores` VALUES (1,'TecnoStore','Calle 10 #20-30','3001112233'),(2,'CompuMax','Carrera 15 #40-20','3002223344'),(3,'DigitalPro','Calle 50 #12-10','3003334455'),(4,'TecnoMax','Calle 20 #15-30','3005556677');
/*!40000 ALTER TABLE `proveedores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Administrador','Acceso completo al sistema'),(2,'Usuario','Acceso basico al sistema'),(3,'Invitado','Acceso limitado'),(4,'Moderador','Control de contenido'),(5,'Editor','Puede editar informacion'),(6,'SuperAdmin','Lo mismo que el adminsitrador pero con super en el nombre');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `id_rol` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `correo` (`correo`),
  KEY `id_rol` (`id_rol`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`id_rol`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=30 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'Juan','Perez','juan@gmail.com','123456',1),(2,'Maria','Lopez','maria@gmail.com','123456',2),(3,'Carlos','Gomez','carlos@gmail.com','123456',3),(4,'Andres','Rodriguez','andres@gmail.com','123456',1),(5,'Laura','Martinez','laura@gmail.com','123456',2),(6,'Pedro','Garcia','pedro@gmail.com','123456',4),(7,'Sofia','Hernandez','sofia@gmail.com','123456',5),(8,'Daniel','Torres','daniel@gmail.com','123456',2),(9,'Camila','Ramirez','camila@gmail.com','123456',3),(10,'Sebastian','Castro','sebastian@gmail.com','123456',4),(11,'Valentina','Moreno','valentina@gmail.com','123456',5),(12,'David','Jimenez','david@gmail.com','123456',2),(13,'Isabella','Rojas','isabella@gmail.com','123456',1),(14,'Samuel','Vargas','samuel@gmail.com','123456',3),(15,'Gabriela','Ortiz','gabriela@gmail.com','123456',4),(16,'camilin','guapachin','camiloguapacha1111@gmail.com','562323',2),(17,'CarlosAncelotti','PruebaRa','carlosfrrealmadrid@gmail.com','$2b$10$jsYrjNbFjE3RgQpDCQUtauy011tTibPJkcmvt5cKX5EGRsRcD6l8i',2),(24,'Admin','Prueba','adminprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',1),(25,'Usuario','Prueba','usuarioprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',2),(26,'Invitado','Prueba','invitadoprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',3),(27,'Moderador','Prueba','moderadorprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',4),(28,'Editor','Prueba','editorprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',5),(29,'Super','Prueba','superprueba@gmail.com','$2b$10$jsMndedaFJM8YF4kwFrj5OA5.gm5Gr1xjtIbQ2zqDgVyNlmjzTEKq',6);
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-27  0:46:24
