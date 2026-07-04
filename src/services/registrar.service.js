const registrarRepository = require("../repositories/registrar.repository");

class RegistrarService {
  async createRegistrar(data) {
    const existingRegistrar = await registrarRepository.findByName(data.name);

    if (existingRegistrar) {
      throw new Error("Registrar already exists.");
    }

    return await registrarRepository.create(data);
  }

  async getAllRegistrars() {
    return await registrarRepository.findAll();
  }

  async getRegistrarById(id) {
    return await registrarRepository.findById(id);
  }

  async updateRegistrar(id, data) {
    return await registrarRepository.update(id, data);
  }

  async deleteRegistrar(id) {
    return await registrarRepository.delete(id);
  }
}

module.exports = new RegistrarService();