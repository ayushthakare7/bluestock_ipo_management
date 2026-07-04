const ipoRepository = require("../repositories/ipo.repository");
const companyRepository = require("../repositories/company.repository");
const registrarRepository = require("../repositories/registrar.repository");
const leadManagerRepository = require("../repositories/leadManager.repository");

class IPOService {
  async createIPO(data) {

    const company = await companyRepository.findById(data.companyId);

    if (!company) {
      throw new Error("Company not found.");
    }

    const registrar = await registrarRepository.findById(data.registrarId);

    if (!registrar) {
      throw new Error("Registrar not found.");
    }

    const leadManager = await leadManagerRepository.findById(data.leadManagerId);

    if (!leadManager) {
      throw new Error("Lead Manager not found.");
    }

    if (data.priceBandMax < data.priceBandMin) {
      throw new Error("Maximum price must be greater than minimum price.");
    }

    if (new Date(data.closeDate) <= new Date(data.openDate)) {
      throw new Error("Close date must be after open date.");
    }

    return await ipoRepository.create(data);
  }

 async getAllIPOs(query) {

    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const skip = (page - 1) * limit;

    const allowedSortFields = [
        "createdAt",
        "listingDate",
        "openDate",
        "closeDate"
    ];

    const sortBy = allowedSortFields.includes(query.sortBy)
        ? query.sortBy
        : "createdAt";

    const order = query.order === "asc" ? "asc" : "desc";

    let where = {};

    if (query.status)
        where.status = query.status;

    if (query.exchange)
        where.exchange = query.exchange;

    if (query.issueType)
        where.issueType = query.issueType;

    if (query.search) {
        where.company = {
            name: {
                contains: query.search,
                mode: "insensitive"
            }
        };
    }

    const ipos = await ipoRepository.findAll(where, {
        skip,
        take: limit,
        sortBy,
        order
    });

    const total = await ipoRepository.count(where);

    return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        ipos
    };
}

  async getIPOById(id) {
    return await ipoRepository.findById(id);
  }

  async updateIPO(id, data) {
    return await ipoRepository.update(id, data);
  }

  async deleteIPO(id) {
    return await ipoRepository.delete(id);
  }
}

module.exports = new IPOService();