import { useState, useEffect } from "react";
import {
  Activity,
  Utensils,
  Moon,
  HeartPulse,
  Droplets,
  Search
} from "lucide-react";

import { getMeals } from "../utils/mealService";
import "./Recovery.css";

function Recovery() {
  const [search, setSearch] = useState("chicken");
  const [query, setQuery] = useState("chicken");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [expandedGuide, setExpandedGuide] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMeals() {
      setLoading(true);
      setError("");
      setSelectedMeal(null);

      try {
        const results = await getMeals(
          query,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setMeals(results);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setMeals([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMeals();

    return () => controller.abort();
  }, [query, retry]);

  const guides = [
    {
      id: "stretching",
      icon: Activity,
      title: "Stretching & Mobility",
      description:
        "Improve flexibility and movement through recovery exercises.",
      button: "View Guide",
      tips: [
        "Use gentle, comfortable movements.",
        "Avoid stretching through pain.",
        "Follow professional guidance when recovering from an injury."
      ]
    },
    {
      id: "nutrition",
      icon: Utensils,
      title: "Nutrition",
      description:
        "Fuel your body before training and replenish it afterward.",
      button: "Nutrition Guide",
      tips: [
        "Eat balanced meals throughout the day.",
        "Include carbohydrates for energy.",
        "Include protein to support muscle recovery.",
        "Personalized nutrition plans are coming soon."
      ]
    },
    {
      id: "sleep",
      icon: Moon,
      title: "Sleep",
      description:
        "Give your body enough time to recover.",
      button: "Sleep Guide",
      tips: [
        "Maintain a consistent sleep schedule.",
        "Allow enough time for a full night's sleep.",
        "Avoid caffeine close to bedtime."
      ]
    },
    {
      id: "rest",
      icon: HeartPulse,
      title: "Rest Days",
      description:
        "Manage fatigue without overworking your body.",
      button: "Recovery Guide",
      tips: [
        "Schedule rest between demanding sessions.",
        "Take additional recovery time when needed.",
        "Do not train through an injury to maintain a streak."
      ]
    }
  ];

  function searchMeals(event) {
    event.preventDefault();

    if (search.trim()) {
      setQuery(search.trim());
      setRetry((previous) => previous + 1);
    }
  }

  return (
    <main className="recovery">
      <h1>Recovery</h1>

      <p>Recovery is part of the work.</p>

      <div className="recovery-grid">
        {guides.map((guide) => {
          const Icon = guide.icon;
          const expanded = expandedGuide === guide.id;

          return (
            <article
              className="recovery-card"
              key={guide.id}
            >
              <Icon size={36} />

              <h2>{guide.title}</h2>
              <p>{guide.description}</p>

              <button
                aria-expanded={expanded}
                onClick={() =>
                  setExpandedGuide(
                    expanded ? null : guide.id
                  )
                }
              >
                {expanded ? "Close Guide" : guide.button}
              </button>

              {expanded && (
                <ul style={{
                  paddingLeft: "20px",
                  lineHeight: "1.8",
                  color: "#aaaaaa"
                }}>
                  {guide.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>

      <section className="hydration-card">
        <Droplets size={36} />

        <div>
          <h2>Stay Hydrated</h2>

          <p>
            Drink water throughout the day, especially
            before, during and after training.
          </p>
        </div>
      </section>

      <section className="recommended-meals">
        <h2>Explore Meals</h2>

        <p>
          Discover meal ideas to support your training
          and recovery.
        </p>

        <form
          className="meal-search"
          onSubmit={searchMeals}
        >
          <Search size={22} />

          <input
            aria-label="Search meals"
            placeholder="Search chicken, rice, pasta..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        <div className="meal-filters">
          {["Chicken", "Rice", "Pasta", "Salmon", "Salad"].map(
            (item) => (
              <button
                key={item}
                onClick={() => {
                  setSearch(item);
                  setQuery(item);
                }}
              >
                {item}
              </button>
            )
          )}
        </div>

        {loading && (
          <p role="status">Loading meals...</p>
        )}

        {error && (
          <div role="alert">
            <p>{error}</p>

            <button
              onClick={() =>
                setRetry((previous) => previous + 1)
              }
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && meals.length === 0 && (
          <p>No meals found. Try another search.</p>
        )}

        {!loading && !error && (
          <div className="meal-grid">
            {meals.slice(0, 9).map((meal) => (
              <article
                className="meal-card"
                key={meal.id}
              >
                <img
                  className="meal-image"
                  src={meal.image}
                  alt={meal.name}
                  loading="lazy"
                />

                <h3>{meal.name}</h3>
                <p>{meal.category}</p>

                <button
                  onClick={() => setSelectedMeal(meal)}
                >
                  View Recipe
                </button>
              </article>
            ))}
          </div>
        )}

        {selectedMeal && (
          <section className="recipe-details">
            <button
              onClick={() => setSelectedMeal(null)}
            >
              Close Recipe
            </button>

            <h2>{selectedMeal.name}</h2>

            <img
              className="recipe-image"
              src={selectedMeal.image}
              alt={selectedMeal.name}
            />

            <h3>Ingredients</h3>

            <ul>
              {selectedMeal.ingredients.map(
                (ingredient, index) => (
                  <li key={index}>
                    {ingredient.amount} {ingredient.name}
                  </li>
                )
              )}
            </ul>

            <h3>Instructions</h3>

            <p style={{ whiteSpace: "pre-line" }}>
              {selectedMeal.instructions}
            </p>

            {selectedMeal.video && (
              <a
                href={selectedMeal.video}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch Recipe Video
              </a>
            )}
          </section>
        )}

        <p style={{
          fontSize: "12px",
          marginTop: "20px"
        }}>
          Recipes provided by TheMealDB.
          These are general meal ideas, not personalized
          nutrition recommendations.
        </p>
      </section>

      <section className="recovery-card"
        style={{ marginTop: "25px" }}
      >
        <Utensils size={30} />

        <h2>Personalized Nutrition</h2>

        <p>
          Meal recommendations based on your training
          schedule, goals and dietary preferences.
        </p>

        <button disabled>Coming Soon</button>
      </section>
    </main>
  );
}

export default Recovery;