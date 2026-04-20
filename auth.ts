import { Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

async function provisionDefaultUsersIfMissing() {
  const usersCount = await prisma.user.count();
  if (usersCount > 0) return;

  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@cerefid.com").toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "Admin12345!";
  const receptionEmail = (process.env.SEED_RECEPTION_EMAIL ?? "recepcion@cerefid.com").toLowerCase();
  const receptionPassword = process.env.SEED_RECEPTION_PASSWORD ?? "Recepcion12345!";

  const [adminHash, receptionHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(receptionPassword, 10),
  ]);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Administrador CEREFID",
      passwordHash: adminHash,
      role: Role.ADMIN,
      isActive: true,
    },
    create: {
      name: "Administrador CEREFID",
      email: adminEmail,
      passwordHash: adminHash,
      role: Role.ADMIN,
      isActive: true,
    },
  });

  await prisma.user.upsert({
    where: { email: receptionEmail },
    update: {
      name: "Recepción CEREFID",
      passwordHash: receptionHash,
      role: Role.RECEPTION,
      isActive: true,
    },
    create: {
      name: "Recepción CEREFID",
      email: receptionEmail,
      passwordHash: receptionHash,
      role: Role.RECEPTION,
      isActive: true,
    },
  });
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(rawCredentials) {
        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (!parsed.success) return null;

        await provisionDefaultUsersIfMissing();

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
        });
        if (!user || !user.isActive) return null;

        const validPassword = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!validPassword) return null;

        return { id: user.id, name: user.name, email: user.email, role: user.role };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as Role) ?? Role.RECEPTION;
      }
      return session;
    },
  },
};

export function getAuthSession() {
  return getServerSession(authOptions);
}
