import { Role } from "@prisma/client";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";

async function upsertUser({
  email,
  password,
  role,
  name,
}: {
  email: string;
  password: string;
  role: Role;
  name: string;
}) {
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role, name, isActive: true },
    create: { email, passwordHash, role, name, isActive: true },
  });
}

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@cerefid.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "Admin12345!";
  const receptionEmail = process.env.SEED_RECEPTION_EMAIL ?? "recepcion@cerefid.com";
  const receptionPassword = process.env.SEED_RECEPTION_PASSWORD ?? "Recepcion12345!";

  await upsertUser({
    email: adminEmail.toLowerCase(),
    password: adminPassword,
    role: Role.ADMIN,
    name: "Administrador CEREFID",
  });
  await upsertUser({
    email: receptionEmail.toLowerCase(),
    password: receptionPassword,
    role: Role.RECEPTION,
    name: "Recepción CEREFID",
  });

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
