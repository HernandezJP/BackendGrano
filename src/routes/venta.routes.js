import express from "express";
import * as controller from "../controllers/venta.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Ventas
 *   description: API para gestión de ventas
 */

/**
 * @swagger
 * /api/ventas:
 *   get:
 *     summary: Obtener todas las ventas
 *     tags: [Ventas]
 *     responses:
 *       200:
 *         description: Lista de ventas
 */
router.get("/", controller.GetAll);
/**
 * @swagger
 * tags:
 *   name: Ventas
 *   description: API para gestión de ventas
 */

/**
 * @swagger
 * /api/ventas/{id}/detalle:
 *   get:
 *     summary: Obtener una venta con su detalle
 *     tags: [Ventas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la venta
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Venta con detalle
 *       404:
 *         description: Venta no encontrada
 */
router.get("/:id/detalle", controller.GetVentaDetalle);
/**
 * @swagger
 * /api/ventas/{id}:
 *   get:
 *     summary: Obtener una venta por ID
 *     tags: [Ventas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la venta
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Venta encontrada
 *       404:
 *         description: Venta no encontrada
 */
router.get("/:id", controller.GetOne);

/**
 * @swagger
 * /api/ventas:
 *   post:
 *     summary: Crear una nueva venta con detalle
 *     tags: [Ventas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - CLI_Cliente
 *               - USU_Usuario
 *               - VEN_Fecha
 *               - VEN_Total
 *               - TIP_Tipo_Pago
 *               - DETALLE
 *             properties:
 *               CLI_Cliente:
 *                 type: number
 *               USU_Usuario:
 *                 type: number
 *               VEN_Fecha:
 *                 type: string
 *                 example: "2026-02-23"
 *               VEN_Total:
 *                 type: number
 *                 format: float
 *               TIP_Tipo_Pago:
 *                 type: number
 *               detalles:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - DVE_Producto
 *                     - DVE_Cantidad
 *                   properties:
 *                     DVE_Producto:
 *                       type: number
 *                     DVE_Cantidad:
 *                       type: number
 *                     DVE_Subtotal:
 *                       type: number
 *                       format: float
 *     responses:
 *       201:
 *         description: Venta creada correctamente con detalle
 */
router.post("/", controller.CreateVenta);

/**
 * @swagger
 * /api/ventas/{id}:
 *   patch:
 *     summary: Actualizar venta
 *     tags: [Ventas]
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
 *         description: Venta actualizada
 *       404:
 *         description: Venta no encontrada
 */
router.patch("/:id", controller.UpdateVenta);

/**
 * @swagger
 * /api/ventas/{id}:
 *   delete:
 *     summary: Eliminar una venta
 *     tags: [Ventas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venta eliminada
 *       404:
 *         description: Venta no encontrada
 */
router.delete("/:id", controller.DeleteVenta);

export default router;