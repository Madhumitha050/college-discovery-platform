"use client";

export default function SaveButton({
  collegeId,
}: {
  collegeId: string;
}) {
  const saveCollege = async () => {
    const res = await fetch("/api/save-college", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ collegeId }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ College Saved!");
    } else {
      alert(data.error);
    }
  };

  return (
    <button
      onClick={saveCollege}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      ❤️ Save College
    </button>
  );
}