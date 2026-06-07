"use client";

import { useState } from "react";
import Link from "next/link";

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  description: string;
}

export default function CollegeList({
  colleges,
}: {
  colleges: College[];
}) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const locations = [...new Set(colleges.map((c) => c.location))];

  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(search.toLowerCase()) ||
      college.location.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "" || college.location === location;

    return matchesSearch && matchesLocation;
  });

  return (
    <>
      <input
        type="text"
        placeholder="Search colleges..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-4 border rounded-lg bg-gray-900 text-white placeholder-gray-400"
      />

      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-full p-3 mb-6 border rounded-lg bg-gray-900 text-white"
      >
        <option value="">All Locations</option>

        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <div className="grid md:grid-cols-2 gap-4">
        {filteredColleges.map((college) => (
          <Link
            key={college.id}
            href={`/college/${college.id}`}
          >
            <div className="border rounded-lg p-5 shadow hover:border-blue-500 hover:shadow-lg transition cursor-pointer">
              <h2 className="text-xl font-bold">
                {college.name}
              </h2>

              <p>📍 {college.location}</p>
              <p>💰 Fees: ₹{college.fees}</p>
              <p>⭐ Rating: {college.rating}</p>
              <p>{college.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}