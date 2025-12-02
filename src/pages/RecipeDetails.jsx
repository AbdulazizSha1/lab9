import { useParams } from "react-router";
import { useEffect, useState } from "react";

const API_KEY = "794cc6e5987f47a98e9ec0053d991e86";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );

      const data = await res.json();
      setRecipe(data);
    }

    load();
  }, [id]);

  if (!recipe) return <p className="text-lg">Loading…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>

      <img
        src={recipe.image}
        className="rounded-lg mb-6 shadow"
        alt={recipe.title}
      />

      <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
      <ul className="list-disc ml-6 mb-6">
        {recipe.extendedIngredients?.map((i) => (
          <li key={i.id}>{i.original}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-2">Instructions</h2>
      <p>{recipe.instructions}</p>
    </div>
  );
}
