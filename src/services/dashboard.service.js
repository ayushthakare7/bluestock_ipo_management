const dashboardRepository = require("../repositories/dashboard.repository");

class DashboardService {

    async getAnalytics() {

        return await dashboardRepository.getAnalytics();

    }

}

module.exports = new DashboardService();