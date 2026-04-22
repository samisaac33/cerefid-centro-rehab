import { prisma } from "@/lib/prisma";

async function main() {
  const defaultServices = [
    { name: "Valoración fisioterapéutica", durationMinutes: 45, basePriceCents: 2500 },
    { name: "Sesión fisioterapia general", durationMinutes: 45, basePriceCents: 2200 },
    { name: "Drenaje linfático", durationMinutes: 60, basePriceCents: 3000 },
  ];

  for (const service of defaultServices) {
    await prisma.serviceCatalog.upsert({
      where: { name: service.name },
      create: service,
      update: service,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
