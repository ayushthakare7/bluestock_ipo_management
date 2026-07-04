const prisma = require("../config/prisma");

class IPORepository {

  async create(data) {
    return await prisma.iPO.create({
      data,
      include: {
        company: true,
        registrar: true,
        leadManager: true,
      },
    });
  }

  async findAll(where, options) {

    return await prisma.iPO.findMany({
        where,
        skip: options.skip,
        take: options.take,
        orderBy: {
            [options.sortBy]: options.order
        },
        include: {
            company: true,
            registrar: true,
            leadManager: true
        }
    });

}

async count(where) {

    return await prisma.iPO.count({
        where
    });

}

async count(where) {

    return await prisma.iPO.count({
        where
    });

}

  async findById(id) {

    return await prisma.iPO.findUnique({
      where: { id },
      include: {
        company: true,
        registrar: true,
        leadManager: true
      }
    });

  }

  async update(id, data) {

    return await prisma.iPO.update({
      where: { id },
      data
    });

  }

  async delete(id) {

    return await prisma.iPO.delete({
      where: { id }
    });

  }

}

module.exports = new IPORepository();