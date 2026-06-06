import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.college.deleteMany();

  await prisma.college.createMany({
    data: [
      {
        name: "PSG College of Technology",
        location: "Coimbatore",
        fees: 120000,
        rating: 4.6,
        description: "Top engineering college in Tamil Nadu",
      },
      {
        name: "Thiagarajar College of Engineering",
        location: "Madurai",
        fees: 110000,
        rating: 4.5,
        description: "Autonomous engineering college",
      },
      {
        name: "SSN College of Engineering",
        location: "Chennai",
        fees: 150000,
        rating: 4.7,
        description: "Leading private engineering institution",
      },
    ],
  });

  console.log("Seeded colleges successfully!");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });