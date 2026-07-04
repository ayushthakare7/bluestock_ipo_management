const ipoService = require("../services/ipo.service");

class IPOController {

  async createIPO(req, res, next) {

    try {

      const ipo = await ipoService.createIPO(req.body);

      res.status(201).json({
        success: true,
        message: "IPO created successfully",
        data: ipo
      });

    } catch (error) {
      next(error);
    }

  }

  async getAllIPOs(req, res, next) {

    try {

        const result = await ipoService.getAllIPOs(req.query);

        res.status(200).json({
            success: true,
            page: result.page,
            limit: result.limit,
            totalRecords: result.total,
            totalPages: result.totalPages,
            data: result.ipos
        });

    } catch (error) {
        next(error);
    }

}

  async getIPOById(req, res, next) {

    try {

      const ipo = await ipoService.getIPOById(Number(req.params.id));

      if (!ipo) {
        return res.status(404).json({
          success: false,
          message: "IPO not found"
        });
      }

      res.status(200).json({
        success: true,
        data: ipo
      });

    } catch (error) {
      next(error);
    }

  }

  async updateIPO(req, res, next) {

    try {

      const ipo = await ipoService.updateIPO(
        Number(req.params.id),
        req.body
      );

      res.status(200).json({
        success: true,
        message: "IPO updated successfully",
        data: ipo
      });

    } catch (error) {
      next(error);
    }

  }

  async deleteIPO(req, res, next) {

    try {

      await ipoService.deleteIPO(Number(req.params.id));

      res.status(200).json({
        success: true,
        message: "IPO deleted successfully"
      });

    } catch (error) {
      next(error);
    }

  }

}

module.exports = new IPOController();