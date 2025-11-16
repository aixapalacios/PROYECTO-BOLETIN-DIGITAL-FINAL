-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1:3307
-- Tiempo de generación: 12-11-2025 a las 15:33:41
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `boletin_digital`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estudiantes`
--

CREATE TABLE `estudiantes` (
  `id_estudiante` int(11) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `correo` varchar(100) DEFAULT NULL,
  `contrasena` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `estudiantes`
--

INSERT INTO `estudiantes` (`id_estudiante`, `nombre`, `correo`, `contrasena`) VALUES
(1, 'aixa palacios', 'pai@gmail.com', '1234'),
(8, 'juan gomez', 'juan123@gmail.com', 'estrella');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materias`
--

CREATE TABLE `materias` (
  `id_materia` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `materias`
--

INSERT INTO `materias` (`id_materia`, `nombre`) VALUES
(1, 'hardware'),
(2, 'ingles'),
(3, 'matematica'),
(4, 'redes'),
(5, 'hardware'),
(6, 'ingles'),
(7, 'matematica'),
(8, 'redes'),
(9, 'programacion'),
(10, '1'),
(11, 'marco juridico'),
(12, 'Mat'),
(13, 'practicas profesionalisantes'),
(14, 'practicas de lenguaje');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `notas`
--

CREATE TABLE `notas` (
  `id_nota` int(11) NOT NULL,
  `id_usuario` int(11) DEFAULT NULL,
  `id_materia` int(11) DEFAULT NULL,
  `nota1` decimal(4,2) DEFAULT NULL,
  `nota2` decimal(4,2) DEFAULT NULL,
  `nota_final` decimal(4,2) DEFAULT NULL,
  `nombre_alumno` varchar(100) NOT NULL,
  `materia` varchar(100) NOT NULL,
  `nota1_cuatr` decimal(4,2) DEFAULT NULL,
  `nota2_cuatr` decimal(4,2) DEFAULT NULL,
  `nota_final_cuatr` decimal(4,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `notas`
--

INSERT INTO `notas` (`id_nota`, `id_usuario`, `id_materia`, `nota1`, `nota2`, `nota_final`, `nombre_alumno`, `materia`, `nota1_cuatr`, `nota2_cuatr`, `nota_final_cuatr`) VALUES
(1, NULL, 3, 9.00, 2.00, 5.00, '', '', NULL, NULL, 8.00),
(2, 1, 3, 2.00, 3.00, 4.00, '', '', NULL, NULL, NULL),
(3, NULL, 3, 2.00, 3.00, 4.00, '', '', NULL, NULL, NULL),
(4, NULL, NULL, 6.00, 2.00, 9.00, '', '', NULL, NULL, NULL),
(5, NULL, NULL, 6.00, 2.00, 9.00, '', '', NULL, NULL, NULL),
(6, NULL, NULL, 6.00, 2.00, 9.00, '', '', NULL, NULL, NULL),
(7, NULL, NULL, 6.00, 2.00, 9.00, '', '', NULL, NULL, NULL),
(8, NULL, NULL, 6.00, 2.00, 9.00, '', '', NULL, NULL, NULL),
(9, NULL, NULL, 2.00, 6.00, 5.00, 'mirko benitez', 'redes', NULL, NULL, NULL),
(10, NULL, NULL, 2.00, 6.00, 5.00, 'mirko benitez', 'redes', NULL, NULL, NULL),
(11, NULL, NULL, 2.00, 6.00, 5.00, 'mirko benitez', 'redes', NULL, NULL, NULL),
(12, NULL, NULL, 2.00, 3.00, 4.00, 'tobias', 'ingles', NULL, NULL, NULL),
(13, 15, 2, 1.00, 4.00, 6.00, '', '', 8.00, 5.00, 6.00),
(14, 16, 9, 8.00, 7.00, 9.00, '', '', 8.00, 10.00, 1.00),
(15, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(16, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(17, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(18, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(19, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(20, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(21, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(22, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(23, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(24, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(25, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(26, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(27, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(28, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(29, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(30, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(31, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(32, 17, 3, 1.00, 4.00, 6.00, '', '', 1.00, 2.00, 6.00),
(33, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(34, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(35, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(36, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(37, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(38, 18, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(39, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(40, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(41, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(42, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(43, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(44, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(45, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(46, 19, 1, 1.00, 3.00, 5.00, '', '', 4.00, 5.00, 6.00),
(47, 20, 11, 3.00, 5.00, 6.00, '', '', 9.00, 8.00, 10.00),
(48, 20, 11, 3.00, 5.00, 6.00, '', '', 9.00, 8.00, 10.00),
(49, 20, 11, 3.00, 5.00, 6.00, '', '', 9.00, 8.00, 10.00),
(50, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(51, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(52, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(53, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(54, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(55, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(56, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(57, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(58, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(59, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(60, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(61, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(62, 17, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(63, 15, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(64, 15, 10, 5.00, 8.00, 9.00, '', '', 3.00, 7.00, 2.00),
(65, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(66, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(67, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(68, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(69, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(70, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(71, 22, 2, 9.00, 10.00, 10.00, '', '', 9.00, 8.00, 4.00),
(74, 22, 12, NULL, NULL, NULL, '', '', 3.00, 2.00, NULL),
(75, 22, 3, 3.00, 4.00, 6.00, '', '', 7.00, 8.00, 9.00),
(76, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(77, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(78, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(79, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(80, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(81, 21, 2, 2.00, 4.00, 5.00, '', '', 6.00, 7.00, 8.00),
(82, 45, 13, 4.00, 5.00, 4.00, '', '', 7.00, 8.00, 9.00),
(83, 45, 13, 4.00, 5.00, 4.00, '', '', 7.00, 8.00, 9.00),
(84, 18, 11, 5.00, 6.00, 7.00, '', '', 8.00, 9.00, 8.00),
(85, 18, 11, 5.00, 6.00, 7.00, '', '', 8.00, 9.00, 8.00),
(86, 18, 11, 5.00, 6.00, 7.00, '', '', 8.00, 9.00, 8.00),
(87, 18, 11, 5.00, 6.00, 7.00, '', '', 8.00, 9.00, 8.00),
(88, 18, 11, 5.00, 6.00, 7.00, '', '', 8.00, 9.00, 8.00),
(89, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(90, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(91, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(92, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(93, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(94, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(95, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(96, 21, 2, 2.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(97, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(98, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(99, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(100, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(101, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(102, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(103, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(104, 47, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(105, 39, 9, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(106, 48, 4, 3.00, 5.00, 2.00, '', '', 3.00, 4.00, 5.00),
(107, 49, 14, 6.00, 6.00, 7.00, '', '', 8.00, 7.00, 6.00),
(108, 49, 14, 6.00, 6.00, 7.00, '', '', 8.00, 7.00, 6.00),
(109, 50, 14, 6.00, 6.00, 7.00, '', '', 8.00, 7.00, 6.00),
(110, 51, 3, 3.00, 5.00, 7.00, '', '', 8.00, 5.00, 3.00),
(111, 52, 1, 3.00, 4.00, 5.00, '', '', 6.00, 7.00, 4.00),
(112, 52, 4, 3.00, 4.00, 5.00, '', '', 6.00, 7.00, 4.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) DEFAULT NULL,
  `dni` varchar(20) DEFAULT NULL,
  `contrasena` varchar(100) DEFAULT NULL,
  `rol` enum('estudiante','alumnado','administrador') NOT NULL,
  `estado` enum('pendiente','aprobado') DEFAULT 'pendiente',
  `curso` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `nombre`, `correo`, `dni`, `contrasena`, `rol`, `estado`, `curso`) VALUES
(1, 'Juan Pérez', 'estudiante@colegio.com', NULL, '1234', 'estudiante', 'pendiente', '6°2'),
(2, 'María López', 'alumnado@colegio.com', NULL, '1234', 'alumnado', 'pendiente', NULL),
(15, 'sofia manfrini', NULL, NULL, NULL, 'estudiante', 'aprobado', '3°2'),
(16, 'agustin gonzaleess', NULL, NULL, NULL, 'estudiante', 'aprobado', '7°2'),
(17, 'aldana palacios', 'palacios@gmail.com', NULL, '1234567', 'estudiante', 'pendiente', '5°2'),
(18, 'felipa zerpa', NULL, NULL, NULL, 'estudiante', 'aprobado', '4°3'),
(19, 'Monica palacios', NULL, NULL, NULL, 'estudiante', 'aprobado', '5°3'),
(20, 'estrella palacios', NULL, NULL, NULL, 'estudiante', 'aprobado', '7°3'),
(21, 'mirko benitez', NULL, NULL, NULL, 'estudiante', 'aprobado', '7°1'),
(22, 'aixa palacios', NULL, NULL, NULL, 'estudiante', 'aprobado', '7°2'),
(34, 'Administrador', 'GVadministrador1976@gmail.com', '00000000', 'administrador66219015', 'administrador', 'aprobado', NULL),
(39, 'graciela palacios', 'gracielafabiana@gmail.com', '86710138', 'gracielapalacios', 'estudiante', 'pendiente', '6°3'),
(40, 'daiana gomez', 'dainagomez15@gmail.com', '96810456', 'angel', 'estudiante', 'aprobado', '6°2'),
(41, 'monica patricia', 'patricia@gmail.com', '25877672', 'felipa', 'estudiante', 'pendiente', '6°3'),
(42, 'aixa palacios', 'aixapalacios86@gmail.com', '96810456', 'estrella', 'alumnado', 'aprobado', NULL),
(43, 'hugo barrera', 'hugobarrera1976@gmail.com', '90718457', 'colegioguevara', 'alumnado', 'aprobado', NULL),
(44, 'paula suviabre', 'paula213@gmail.com', '46810168', 'practicasdelengua', 'alumnado', 'pendiente', NULL),
(45, 'dafne medina', NULL, NULL, NULL, 'estudiante', 'aprobado', '6°1'),
(46, 'lourdes gonsalez', 'gonsalezluli@gmail.com', '1326541', 'miga', 'alumnado', 'aprobado', NULL),
(47, 'emanuel gomez', NULL, NULL, NULL, 'estudiante', 'pendiente', '4°1'),
(48, 'luna palacios', NULL, NULL, NULL, 'estudiante', 'pendiente', '3°1'),
(49, 'coco palacios', NULL, NULL, NULL, 'estudiante', 'pendiente', '1°1'),
(50, 'morena palacios', NULL, NULL, NULL, 'estudiante', 'pendiente', '1°2'),
(51, 'soledad baez', NULL, NULL, NULL, 'estudiante', 'pendiente', '1°3'),
(52, 'carlos baez', NULL, NULL, NULL, 'estudiante', 'pendiente', '2°1');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `estudiantes`
--
ALTER TABLE `estudiantes`
  ADD PRIMARY KEY (`id_estudiante`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- Indices de la tabla `materias`
--
ALTER TABLE `materias`
  ADD PRIMARY KEY (`id_materia`);

--
-- Indices de la tabla `notas`
--
ALTER TABLE `notas`
  ADD PRIMARY KEY (`id_nota`),
  ADD KEY `id_materia` (`id_materia`),
  ADD KEY `notas_ibfk_1` (`id_usuario`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `estudiantes`
--
ALTER TABLE `estudiantes`
  MODIFY `id_estudiante` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `materias`
--
ALTER TABLE `materias`
  MODIFY `id_materia` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `notas`
--
ALTER TABLE `notas`
  MODIFY `id_nota` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=113;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=53;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `notas`
--
ALTER TABLE `notas`
  ADD CONSTRAINT `notas_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE,
  ADD CONSTRAINT `notas_ibfk_2` FOREIGN KEY (`id_materia`) REFERENCES `materias` (`id_materia`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
