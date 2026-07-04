const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.iPO.deleteMany();
  await prisma.company.deleteMany();
  await prisma.registrar.deleteMany();
  await prisma.leadManager.deleteMany();

  // Companies
  const companies = await prisma.company.createMany({
    data: [
      {
        name: "Tata Technologies",
        logo: "tata.png",
        description: "Technology Company",
        sector: "IT"
      },
      {
        name: "Infosys",
        logo: "infosys.png",
        description: "Software Company",
        sector: "IT"
      },
      {
        name: "Paytm",
        logo: "paytm.png",
        description: "Fintech",
        sector: "Finance"
      },
      {
        name: "Zomato",
        logo: "zomato.png",
        description: "Food Delivery",
        sector: "Food"
      },
      {
        name: "Reliance Retail",
        logo: "reliance.png",
        description: "Retail",
        sector: "Retail"
      }
    ]
  });

  const registrars = await prisma.registrar.createMany({
    data: [
      {
        name: "Link Intime",
        website: "https://linkintime.co.in",
        email: "support@linkintime.co.in",
        phone: "18001026058"
      },
      {
        name: "KFin Technologies",
        website: "https://kfintech.com",
        email: "support@kfintech.com",
        phone: "18003094001"
      }
    ]
  });

  const leadManagers = await prisma.leadManager.createMany({
    data: [
      {
        name: "ICICI Securities",
        website: "https://www.icicisecurities.com",
        email: "support@icicisecurities.com",
        phone: "18002023344"
      },
      {
        name: "Axis Capital",
        website: "https://www.axiscapital.co.in",
        email: "info@axiscapital.co.in",
        phone: "18002025577"
      }
    ]
  });

  // Fetch inserted IDs
  const companyList = await prisma.company.findMany();
  const registrarList = await prisma.registrar.findMany();
  const leadManagerList = await prisma.leadManager.findMany();

  await prisma.iPO.createMany({
    data: [
      {
        companyId: companyList[0].id,
        registrarId: registrarList[0].id,
        leadManagerId: leadManagerList[0].id,
        priceBandMin: 500,
        priceBandMax: 550,
        issueSize: 1500000000,
        lotSize: 30,
        issueType: "BOOK_BUILT",
        exchange: "NSE",
        status: "UPCOMING",
        openDate: new Date("2026-07-10"),
        closeDate: new Date("2026-07-14"),
        listingDate: new Date("2026-07-18")
      },
      {
        companyId: companyList[1].id,
        registrarId: registrarList[1].id,
        leadManagerId: leadManagerList[1].id,
        priceBandMin: 300,
        priceBandMax: 350,
        issueSize: 900000000,
        lotSize: 20,
        issueType: "BOOK_BUILT",
        exchange: "BSE",
        status: "OPEN",
        openDate: new Date("2026-08-01"),
        closeDate: new Date("2026-08-05"),
        listingDate: new Date("2026-08-10")
      }
    ]
  });

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });