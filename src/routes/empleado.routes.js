import express from "express";
import * as controller from "../controllers/empleado.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Empleados
 *   description: API para gestión de empleados
 */

/**
 * @swagger
 * /api/empleados:
 *   get:
 *     summary: Obtener todos los empleados
 *     tags: [Empleados]
 *     responses:
 *       200:
 *         description: Lista de empleados
 */
router.get("/", controller.GetAll);

/**
 * @swagger
 * /api/empleados/{id}:
 *   get:
 *     summary: Obtener un empleado por ID
 *     tags: [Empleados]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del empleado
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Empleado encontrado
 *       404:
 *         description: Empleado no encontrado
 */
router.get("/:id", controller.GetOne);

/**
 * @swagger
 * /api/empleados:
 *   post:
 *     summary: Crear un nuevo empleado
 *     tags: [Empleados]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - EMP_Primer_Nombre
 *               - EMP_Primer_Apellido
 *               - EMP_Numero_Identificacion
 *               - EMP_Correo_Electronico
 *             properties:
 *               EMP_Primer_Nombre:
 *                 type: string
 *               EMP_Segundo_Nombre:
 *                 type: string
 *               EMP_Primer_Apellido:
 *                 type: string
 *               EMP_Segundo_Apellido:
 *                 type: string
 *               EMP_DPI:
 *                 type: number
 *               EMP_Correo_Electronico:
 *                 type: string
 *               EMP_Telefono_Celular:
 *                 type: number
 *               EMP_Departamento:
 *                 type: string
 *               EMP_Municipio:
 *                 type: string
 *               EMP_Colonia:
 *                 type: string
 *               EMP_Numero_Calle:
 *                 type: string
 *               EMP_Numero_Casa:
 *                 type: string
 *     responses:
 *       201:
 *         description: Empleado creado correctamente
 */
router.post("/", controller.CreateEmpleado);

/**
 * @swagger
 * /api/empleados/{id}:
 *   patch:
 *     summary: Actualizar empleado
 *     tags: [Empleados]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Empleado actualizado
 *       404:
 *         description: Empleado no encontrado
 */
router.patch("/:id", controller.UpdateEmpleado);

/**
 * @swagger
 * .api/empleados/{id}:
 *   delete:
 *     summary: Eliminar un empleado
 *     tags: [Empleados]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Empleado eliminado
 *       404:
 *         description: Empleado no encontrado
 */
router.delete("/:id", controller.DeleteEmpleado);

export default router;