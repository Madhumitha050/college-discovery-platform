import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const colleges = await prisma.college.findMany();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        College Discovery Platform
      </h1>

      <input
        type="text"
        placeholder="Search colleges..."
        className="w-full p-3 mb-6 border rounded-lg text-black"
      />

      <div className="grid md:grid-cols-2 gap-4">
        {colleges.map((college) => (
          <Link
            key={college.id}
            href={`/college/${college.id}`}
          >
            <div className="border rounded-lg p-5 shadow hover:border-blue-500 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-xl font-bold">
                {college.name}
              </h2>

              <p>{college.location}</p>
              <p>Fees: ₹{college.fees}</p>
              <p>⭐ {college.rating}</p>
              <p>{college.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}