import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CollegePage({
  params,
}: PageProps) {
  const { id } = await params;

  const college = await prisma.college.findUnique({
    where: {
      id,
    },
  });

  if (!college) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold">
          College not found
        </h1>
      </main>
    );
  }

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">
        {college.name}
      </h1>

      <p className="text-xl mb-2">
        📍 {college.location}
      </p>

      <p className="mb-2">
        💰 Fees: ₹{college.fees}
      </p>

      <p className="mb-2">
        ⭐ Rating: {college.rating}
      </p>

      <p className="mt-4">
        {college.description}
      </p>
    </main>
  );
}