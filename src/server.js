import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import cors from "cors";
import dotenv from "dotenv";

import rolRoutes from "./routes/rol.routes.js";
import tipoRoutes from "./routes/tipo.routes.js";
import empleadoRoutes from "./routes/empleado.routes.js";
import clienteRoutes from "./routes/cliente.routes.js";




dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Granos",
      version: "1.0.0",
      description: "Documentación de la API del sistema",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/routes/*.js"], 
};

const specs = swaggerJsdoc(options);
app.use("/api-granos", swaggerUi.serve, swaggerUi.setup(specs));

app.use("/api/roles", rolRoutes);
app.use("/api/tipos", tipoRoutes);
app.use("/api/empleados", empleadoRoutes);
app.use("/api/clientes", clienteRoutes);




app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});

