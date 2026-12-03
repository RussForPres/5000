const API_URL =
  "https://www.themealdb.com/api/json/v1/1";

export async function getMeals(search = "chicken", signal) {
  const response = await fetch(
    `${API_URL}/search.php?s=${encodeURIComponent(search)}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error("Unable to load meals. Please try again.");
  }

  const data = await response.json();

  return (data.meals || []).map((meal) => ({
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    instructions: meal.strInstructions,
    source: meal.strSource,
    video: meal.strYoutube,
    ingredients: Array.from({ length: 20 }, (_, index) => {
      const number = index + 1;

      return {
        name: meal[`strIngredient${number}`]?.trim(),
        amount: meal[`strMeasure${number}`]?.trim()
      };
    }).filter((ingredient) => ingredient.name)
  }));
}