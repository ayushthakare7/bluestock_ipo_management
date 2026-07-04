const prisma = require("../config/prisma");

class DashboardRepository {

    async getAnalytics() {

        const [
            totalCompanies,
            totalRegistrars,
            totalLeadManagers,
            totalIPOs,
            upcomingIPOs,
            openIPOs,
            closedIPOs,
            listedIPOs
        ] = await Promise.all([

            prisma.company.count(),

            prisma.registrar.count(),

            prisma.leadManager.count(),

            prisma.iPO.count(),

            prisma.iPO.count({
                where: {
                    status: "UPCOMING"
                }
            }),

            prisma.iPO.count({
                where: {
                    status: "OPEN"
                }
            }),

            prisma.iPO.count({
                where: {
                    status: "CLOSED"
                }
            }),

            prisma.iPO.count({
                where: {
                    status: "LISTED"
                }
            })

        ]);

        return {
            totalCompanies,
            totalRegistrars,
            totalLeadManagers,
            totalIPOs,
            upcomingIPOs,
            openIPOs,
            closedIPOs,
            listedIPOs
        };

    }

}

module.exports = new DashboardRepository();