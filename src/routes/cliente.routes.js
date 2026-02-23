import express from "express";
import * as controller from "../controllers/cliente.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Clientes
 *   description: API para gestión de clientes
 */

/**
 * @swagger
 * /api/clientes:
 *   get:
 *     summary: Obtener todos los clientes
 *     tags: [Clientes]
 *     responses:
 *       200:
 *         description: Lista de clientes
 */
router.get("/", controller.GetAll);

/**
 * @swagger
 * /api/clientes/{nit}:
 *   get:
 *     summary: Obtener un cliente por NIT
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: nit
 *         required: true
 *         description: ID del cliente
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Cliente encontrado
 *       404:
 *         description: Cliente no encontrado
 */
router.get("/:nit", controller.GetOne);

/**
 * @swagger
 * /api/clientes:
 *   post:
 *     summary: Crear un nuevo cliente
 *     tags: [Clientes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - CLI_Primer_Nombre
 *               - CLI_Segundo_Nombre
 *               - CLI_Primer_Apellido
 *               - CLI_Segundo_Apellido
 *               - CLI_NIT
 *               - CLI_Correo_Electronico
 *               - CLI_Telefono_Celular
 *               - CLI_Departamento
 *               - CLI_Municipio
 *               - CLI_Colonia
 *               - CLI_Numero_Calle
 *               - CLI_Numero_Casa
 *             properties:
 *               CLI_Primer_Nombre:
 *                 type: string
 *               CLI_Segundo_Nombre:
 *                 type: string
 *               CLI_Primer_Apellido:
 *                 type: string
 *               CLI_Segundo_Apellido:
 *                 type: string
 *               CLI_NIT:
 *                 type: number
 *               CLI_Correo_Electronico:
 *                 type: string
 *               CLI_Telefono_Celular:
 *                 type: number
 *               CLI_Departamento:
 *                 type: string
 *               CLI_Municipio:
 *                 type: string
 *               CLI_Colonia:
 *                 type: string
 *               CLI_Numero_Calle:
 *                 type: string
 *               CLI_Numero_Casa:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cliente creado correctamente
 */
router.post("/", controller.CreateCliente);

/**
 * @swagger
 * /api/clientes/{nit}:
 *   patch:
 *     summary: Actualizar cliente
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: nit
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
 *         description: Cliente actualizado
 *       404:
 *         description: Cliente no encontrado
 */
router.patch("/:nit", controller.UpdateCliente);

/**
 * @swagger
 * /api/clientes/{nit}:
 *   delete:
 *     summary: Eliminar un cliente
 *     tags: [Clientes]
 *     parameters:
 *       - in: path
 *         name: nit
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cliente eliminado
 *       404:
 *         description: Cliente no encontrado
 */
router.delete("/:nit", controller.DeleteCliente);

export default router;