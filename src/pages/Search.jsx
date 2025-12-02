import { useState } from "react";
import { Link } from "react-router";

const API_KEY = "794cc6e5987f47a98e9ec0053d991e86";

export default function Search() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!query) return;

    setLoading(true);
    setRecipes([]);

    try {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&number=12&query=${query}`
      );

      const data = await res.json();

      setRecipes(data.results || []);
    } catch (e) {
      console.error("Error:", e);
    }

    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6 text-slate-800">Search Recipes</h1>

      <div className="flex gap-3 mb-6">
        <input
          className="border px-4 py-2 rounded-lg w-full"
          type="text"
          placeholder="Search…"
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          onClick={searchRecipes}
        >
          Search
        </button>
      </div>

      {loading && <p className="text-xl text-gray-600">Loading…</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {recipes.map((r) => (
          <Link
            key={r.id}
            to={`/recipe/${r.id}`}
            className="shadow rounded-lg p-4 hover:scale-[1.02] transition border"
          >
            <img src={r.image} alt={r.title} className="rounded-lg mb-3" />
            <h2 className="font-semibold">{r.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
