const leadManagerService = require("../services/leadManager.service");

class LeadManagerController {
  async createLeadManager(req, res, next) {
    try {
      const leadManager = await leadManagerService.createLeadManager(req.body);

      res.status(201).json({
        success: true,
        message: "Lead Manager created successfully",
        data: leadManager,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllLeadManagers(req, res, next) {
    try {
      const leadManagers = await leadManagerService.getAllLeadManagers();

      res.status(200).json({
        success: true,
        count: leadManagers.length,
        data: leadManagers,
      });
    } catch (error) {
      next(error);
    }
  }

  async getLeadManagerById(req, res, next) {
    try {
      const leadManager = await leadManagerService.getLeadManagerById(
        Number(req.params.id)
      );

      if (!leadManager) {
        return res.status(404).json({
          success: false,
          message: "Lead Manager not found",
        });
      }

      res.status(200).json({
        success: true,
        data: leadManager,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLeadManager(req, res, next) {
    try {
      const leadManager = await leadManagerService.updateLeadManager(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "Lead Manager updated successfully",
        data: leadManager,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteLeadManager(req, res, next) {
    try {
      await leadManagerService.deleteLeadManager(Number(req.params.id));

      res.status(200).json({
        success: true,
        message: "Lead Manager deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LeadManagerController();