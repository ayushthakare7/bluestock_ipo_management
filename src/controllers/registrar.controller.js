const registrarService = require("../services/registrar.service");

class RegistrarController {
  async createRegistrar(req, res, next) {
    try {
      const registrar = await registrarService.createRegistrar(req.body);

      res.status(201).json({
        success: true,
        message: "Registrar created successfully",
        data: registrar,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllRegistrars(req, res, next) {
    try {
      const registrars = await registrarService.getAllRegistrars();

      res.status(200).json({
        success: true,
        count: registrars.length,
        data: registrars,
      });
    } catch (error) {
      next(error);
    }
  }

  async getRegistrarById(req, res, next) {
    try {
      const registrar = await registrarService.getRegistrarById(
        Number(req.params.id)
      );

      if (!registrar) {
        return res.status(404).json({
          success: false,
          message: "Registrar not found",
        });
      }

      res.status(200).json({
        success: true,
        data: registrar,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRegistrar(req, res, next) {
    try {
      const registrar = await registrarService.updateRegistrar(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Registrar updated successfully",
        data: registrar,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteRegistrar(req, res, next) {
    try {
      await registrarService.deleteRegistrar(Number(req.params.id));

      res.status(200).json({
        success: true,
        message: "Registrar deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RegistrarController();