const companyRepository = require("../repositories/company.repository");

class CompanyService {
  async createCompany(data) {
    const existingCompany = await companyRepository.findByName(data.name);

    if (existingCompany) {
      throw new Error("Company already exists.");
    }

    return await companyRepository.create(data);
  }

  async getAllCompanies() {
    return await companyRepository.findAll();
  }

  async getCompanyById(id) {
    return await companyRepository.findById(id);
  }

  async updateCompany(id, data) {
    return await companyRepository.update(id, data);
  }

  async deleteCompany(id) {
    return await companyRepository.delete(id);
  }
}

module.exports = new CompanyService();