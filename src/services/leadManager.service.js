const leadManagerRepository = require("../repositories/leadManager.repository");

class LeadManagerService {
  async createLeadManager(data) {
    const existingLeadManager = await leadManagerRepository.findByName(data.name);

    if (existingLeadManager) {
      throw new Error("Lead Manager already exists.");
    }

    return await leadManagerRepository.create(data);
  }

  async getAllLeadManagers() {
    return await leadManagerRepository.findAll();
  }

  async getLeadManagerById(id) {
    return await leadManagerRepository.findById(id);
  }

  async updateLeadManager(id, data) {
    return await leadManagerRepository.update(id, data);
  }

  async deleteLeadManager(id) {
    return await leadManagerRepository.delete(id);
  }
}

module.exports = new LeadManagerService();