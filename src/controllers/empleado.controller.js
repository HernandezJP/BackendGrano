import * as service from "../services/empleado.service.js";

export async function GetAll(req, res) {
  try {

    const empleados = await service.GetEmpleados();

    res.status(200).json(empleados);

  } catch (error) {
 
    res.status(500).json({
      message: error.message
    });

  }
}

export async function GetOne(req, res) {
  try {

    const id = req.params.id;

    const empleado = await service.GetEmpleado(id);

    res.status(200).json(empleado);

  } catch (error) {

    res.status(404).json({
      message: error.message
    });

  }
}

export async function CreateEmpleado(req, res) {
  try {

    const result = await service.CreateEmpleado(req.body);

    res.status(201).json(result);

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }
}

export async function UpdateEmpleado(req, res) {
  try {

    const id = req.params.id;

    const result = await service.UpdateEmpleado(id, req.body);

    res.status(200).json(result);

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }
}

export async function DeleteEmpleado(req, res) {
  try {

    const id = req.params.id;

    await service.DeleteEmpleado(id);

    res.status(204).send();

  } catch (error) {

    res.status(404).json({
      message: error.message
    });

  }
}