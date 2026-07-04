const dashboardService = require("../services/dashboard.service");

class DashboardController {

    async getAnalytics(req, res, next) {

        try {

            const analytics = await dashboardService.getAnalytics();

            res.status(200).json({
                success: true,
                data: analytics
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new DashboardController();