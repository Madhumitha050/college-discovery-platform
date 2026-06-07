import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import SaveButton from "@/components/SaveButton";
export default async function CollegePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const college = await prisma.college.findUnique({
    where: { id },
  });

  if (!college) {
    notFound();
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">
        {college.name}
      </h1>

      <div className="border rounded-lg p-6 space-y-3">
        <p>
          <strong>📍 Location:</strong> {college.location}
        </p>

        <p>
          <strong>💰 Fees:</strong> ₹{college.fees}
        </p>

        <p>
          <strong>⭐ Rating:</strong> {college.rating}
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <p>{college.description}</p>

        <SaveButton collegeId={college.id} />
      </div>
    </main>
  );
}