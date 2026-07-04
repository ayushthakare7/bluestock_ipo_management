const prisma = require("../config/prisma");

class LeadManagerRepository {
  async create(data) {
    return await prisma.leadManager.create({
      data,
    });
  }

  async findAll() {
    return await prisma.leadManager.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id) {
    return await prisma.leadManager.findUnique({
      where: { id },
    });
  }

  async findByName(name) {
    return await prisma.leadManager.findUnique({
      where: { name },
    });
  }

  async update(id, data) {
    return await prisma.leadManager.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return await prisma.leadManager.delete({
      where: { id },
    });
  }
}

module.exports = new LeadManagerRepository();