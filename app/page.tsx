// app/page.tsx
"use client";
import { useState } from "react";

export default function Page() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<string | null>(null);

  async function findRecipe() {
    if (!query.trim()) return;
    setLoading(true);
    setRecipe(null);

    // یہ صرف ڈیمو کے لیے ہے — آپ یہاں اپنی AI API کال لگا سکتے ہیں
    await new Promise((r) => setTimeout(r, 1000));
    setRecipe(`🍽️ Recipe for "${query}": 
1. Chop ingredients
2. Cook on medium heat
3. Serve hot & enjoy!`);
    setLoading(false);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 space-y-6">
      <h1 className="text-3xl font-bold">AI Recipe Finder</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter ingredients (e.g. chicken, rice)"
        className="border rounded-xl p-3 w-full max-w-md text-lg"
      />

      <button
        onClick={findRecipe}
        disabled={loading}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Finding Recipe..." : "Find Recipe"}
      </button>

      {recipe && (
        <pre className="bg-gray-100 p-4 rounded-xl whitespace-pre-wrap max-w-md">
          {recipe}
        </pre>
      )}
    </main>
  );
}
