const prisma = require("../config/prisma");

class CompanyRepository {
  async create(data) {
    return await prisma.company.create({
      data,
    });
  }

  async findAll() {
    return await prisma.company.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id) {
    return await prisma.company.findUnique({
      where: { id },
    });
  }

  async findByName(name) {
    return await prisma.company.findUnique({
      where: { name },
    });
  }

  async update(id, data) {
    return await prisma.company.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return await prisma.company.delete({
      where: { id },
    });
  }
}

module.exports = new CompanyRepository();