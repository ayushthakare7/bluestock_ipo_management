const prisma = require("../config/prisma");

class RegistrarRepository {
  async create(data) {
    return await prisma.registrar.create({
      data,
    });
  }

  async findAll() {
    return await prisma.registrar.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id) {
    return await prisma.registrar.findUnique({
      where: { id },
    });
  }

  async findByName(name) {
    return await prisma.registrar.findUnique({
      where: { name },
    });
  }

  async update(id, data) {
    return await prisma.registrar.update({
      where: { id },
      data,
    });
  }

  async delete(id) {
    return await prisma.registrar.delete({
      where: { id },
    });
  }
}

module.exports = new RegistrarRepository();