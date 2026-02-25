import express from "express";
import * as controller from "../controllers/tipo.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Tipos
 *   description: Gestión de tipos
 */

/**
 * @swagger
 * /api/tipos:
 *   get:
 *     summary: Obtener todos los tipos de pago
 *     tags: [Tipos]
 *     responses:
 *       200:
 *         description: Lista de tipos
 */
router.get("/", controller.GetAll);

/**
 * @swagger
 * /api/tipos/{id}:
 *   get:
 *     summary: Obtener un tipo de pago por ID
 *     tags: [Tipos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tipo encontrado
 *       404:
 *         description: Tipo no encontrado
 */
router.get("/:id", controller.GetById);

/**
 * @swagger
 * /api/tipos:
 *   post:
 *     summary: Crear un nuevo tipo de pago
 *     tags: [Tipos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tipo creado correctamente
 */
router.post("/", controller.Create);

/**
 * @swagger
 * /api/tipos/{id}:
 *   patch:
 *     summary: Actualizar un tipo de pago
 *     tags: [Tipos]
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
 *             properties:
 *               nombre:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tipo actualizado correctamente
 *       404:
 *         description: Tipo no encontrado
 */
router.patch("/:id", controller.Update);

/**
 * @swagger
 * /api/tipos/{id}:
 *   delete:
 *     summary: Eliminar un tipo de pago
 *     tags: [Tipos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tipo eliminado correctamente
 *       404:
 *         description: Tipo no encontrado
 */
router.delete("/:id", controller.Delete);

export default router;