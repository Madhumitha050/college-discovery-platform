import { prisma } from "@/lib/prisma";
import CollegeList from "@/components/CollegeList";

export default async function Home() {
  const colleges = await prisma.college.findMany();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        College Discovery Platform
      </h1>

      <CollegeList colleges={colleges} />
    </main>
  );
}