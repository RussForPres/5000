import { useState } from "react";
import { Search, CirclePlay } from "lucide-react";
import "./Training.css";

const drills = [
  { id: 1, name: "Cone Weaving", skill: "Dribbling", completed: 0 },
  { id: 2, name: "Weak Foot Finishing", skill: "Shooting", completed: 0 },
  { id: 3, name: "Wall Passing", skill: "Passing", completed: 0 },
  { id: 4, name: "Inside Outside Touches", skill: "Ball Control", completed: 0 },
  { id: 5, name: "Alternating Foot Juggling", skill: "Juggling", completed: 0 },
  { id: 6, name: "First Touch Control", skill: "Ball Control", completed: 0 }
];

function Training() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Dribbling",
    "Shooting",
    "Passing",
    "Ball Control",
    "Juggling"
  ];

  const filteredDrills = drills.filter((drill) =>
    (category === "All" || drill.skill === category) &&
    drill.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="training">
      <h1>Drill Library</h1>

      <div className="drill-search">
        <Search size={22} />
        <input
          placeholder="Search drills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="drill-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "selected" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="drill-grid">
        {filteredDrills.map((drill) => (
          <article className="drill-card" key={drill.id}>
            <CirclePlay size={36} />
            <h2>{drill.name}</h2>
            <p>{drill.skill}</p>
            <span>Completed {drill.completed} times</span>
          </article>
        ))}

        {filteredDrills.length === 0 && (
          <p>No drills found.</p>
        )}
      </div>
    </main>
  );
}

export default Training;