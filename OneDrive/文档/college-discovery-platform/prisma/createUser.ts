import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.create({
    data: {
      id: "test-user",
      name: "Madhumitha",
      email: "madhumitha@test.com",
      password: "password123",
    },
  });

  console.log("User created!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });