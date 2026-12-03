import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  CirclePlay,
  Plus,
  Check,
  Clock,
  Camera
} from "lucide-react";

import { useTraining } from "../contexts/TrainingContext";
import PhotoUpload from "../components/PhotoUpload";
import "./Training.css";

const drills = [
  {
    id: 1,
    name: "Cone Weaving",
    skill: "Dribbling",
    repTime: 5,
    rest: 5
  },
  {
    id: 2,
    name: "Weak Foot Finishing",
    skill: "Shooting",
    repTime: 10,
    rest: 5
  },
  {
    id: 3,
    name: "Wall Passing",
    skill: "Passing",
    repTime: 3,
    rest: 2
  },
  {
    id: 4,
    name: "Inside Outside Touches",
    skill: "Ball Control",
    repTime: 5,
    rest: 5
  },
  {
    id: 5,
    name: "Alternating Foot Juggling",
    skill: "Juggling",
    repTime: 5,
    rest: 3
  },
  {
    id: 6,
    name: "First Touch Control",
    skill: "Ball Control",
    repTime: 5,
    rest: 5
  }
];

function Training() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [settings, setSettings] = useState({});
  const [stage, setStage] = useState("builder");
  const [beforePhoto, setBeforePhoto] = useState(null);
  const [afterPhoto, setAfterPhoto] = useState(null);
  const [startedAt, setStartedAt] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [completedDrills, setCompletedDrills] = useState([]);
  const [notes, setNotes] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [photoLoading, setPhotoLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const buildingSession =
    location.state?.buildingSession === true;

  const {
    sessions,
    selectedDrills,
    addDrill,
    removeDrill,
    completeSession
  } = useTraining();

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

  function getSettings(drill) {
    return settings[drill.id] || {
      sets: 3,
      reps: 10,
      repTime: drill.repTime,
      rest: drill.rest
    };
  }

  function updateSettings(drill, field, value) {
    setSettings((previous) => ({
      ...previous,
      [drill.id]: {
        ...getSettings(drill),
        [field]: value
      }
    }));
  }

  const estimatedSeconds = selectedDrills.reduce(
    (total, drill) => {
      const config = getSettings(drill);
      const reps = config.reps * 2;

      return total +
        config.sets * (
          reps * config.repTime +
          Math.max(0, reps - 1) * config.rest
        ) +
        Math.max(0, config.sets - 1) * 15;
    },
    0
  ) + Math.max(0, selectedDrills.length - 1) * 15;

  const estimatedMinutes = Math.ceil(estimatedSeconds / 60);

  useEffect(() => {
    if (startedAt === null) return;

    const timer = setInterval(() => {
      setSeconds(
        Math.floor((Date.now() - startedAt) / 1000)
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [startedAt]);

  function formatTime(time) {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const remainingSeconds = time % 60;

    return [hours, minutes, remainingSeconds]
      .map((number) => String(number).padStart(2, "0"))
      .join(":");
  }

  function uploadPhoto(event, setter) {
    const file = event.target.files[0];

    event.target.value = "";

    if (!file || photoLoading) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select an image.");
      return;
    }

    setPhotoError("");
    setPhotoLoading(true);
    setter(null);

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        try {
          const canvas = document.createElement("canvas");

          const scale = Math.min(
            1,
            800 / Math.max(image.width, image.height)
          );

          canvas.width = Math.round(image.width * scale);
          canvas.height = Math.round(image.height * scale);

          const context = canvas.getContext("2d");

          context.drawImage(
            image,
            0,
            0,
            canvas.width,
            canvas.height
          );

          setter(canvas.toDataURL("image/jpeg", 0.7));
        } catch {
          setPhotoError("Unable to process your picture.");
        } finally {
          setPhotoLoading(false);
        }
      };

      image.onerror = () => {
        setPhotoError(
          "Unable to open this picture. Try a JPG or PNG image."
        );

        setPhotoLoading(false);
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      setPhotoError("Unable to load your picture.");
      setPhotoLoading(false);
    };

    reader.readAsDataURL(file);
  }

  function startWorkout() {
    if (!beforePhoto || photoLoading) return;

    setCompletedDrills([]);
    setSeconds(0);
    setStartedAt(Date.now());
    setStage("active");
  }

  function toggleCompleted(id) {
    setCompletedDrills((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function finishWorkout() {
    if (!afterPhoto || startedAt === null || photoLoading) return;

    const duration = (Date.now() - startedAt) / 60000;

    const saved = completeSession(duration, {
      estimatedDuration: estimatedMinutes,
      beforePhoto,
      afterPhoto,
      notes,
      drills: selectedDrills
        .filter((drill) => completedDrills.includes(drill.id))
        .map((drill) => ({
          ...drill,
          ...getSettings(drill)
        }))
    });

    if (saved === false) {
      setPhotoError("Training is currently locked.");
      return;
    }

    setStartedAt(null);
    navigate("/progress");
  }

  if (stage === "before") {
    return (
      <main className="training">
        <h1>Before Training</h1>

        <section className="photo-card">
          <Camera size={40} />

          <h2>Add Your Starting Picture</h2>

          <p>Your workout timer starts when you submit it.</p>

          <PhotoUpload
            onChange={(e) => uploadPhoto(e, setBeforePhoto)}
          />

          {photoLoading && (
            <p role="status">Processing picture...</p>
          )}

          {photoError && <p role="alert">{photoError}</p>}

          {beforePhoto && (
            <img
              className="training-photo"
              src={beforePhoto}
              alt="Before training"
            />
          )}

          <button
            className="workout-button"
            disabled={!beforePhoto || photoLoading}
            onClick={startWorkout}
          >
            SUBMIT & START WORKOUT
          </button>

          <button
            className="secondary-button"
            disabled={photoLoading}
            onClick={() => setStage("builder")}
          >
            Back
          </button>
        </section>
      </main>
    );
  }

  if (stage === "active") {
    return (
      <main className="training">
        <h1>Workout In Progress</h1>

        <section className="workout-timer">
          <Clock size={40} />
          <p>Actual Training Time</p>
          <h1>{formatTime(seconds)}</h1>
          <p>Estimated duration: {estimatedMinutes} minutes</p>
        </section>

        <section className="session-builder">
          <h2>Your Exercises</h2>

          <p>
            {completedDrills.length} of {selectedDrills.length}
            {" "}exercises completed
          </p>

          <progress
            value={completedDrills.length}
            max={selectedDrills.length}
          />

          {selectedDrills.map((drill) => {
            const config = getSettings(drill);
            const completed = completedDrills.includes(drill.id);

            return (
              <div className="selected-drill" key={drill.id}>
                <h3>{drill.name}</h3>

                <p>
                  {config.sets} sets · {config.reps} reps per foot
                </p>

                <p>{config.rest} seconds rest between reps</p>

                <button
                  className={`select-drill ${completed ? "chosen" : ""}`}
                  onClick={() => toggleCompleted(drill.id)}
                >
                  {completed ? "✓ Completed" : "Mark Complete"}
                </button>
              </div>
            );
          })}

          <button
            className="workout-button"
            disabled={
              completedDrills.length !== selectedDrills.length
            }
            onClick={() => {
              setPhotoError("");
              setStage("after");
            }}
          >
            FINISH WORKOUT
          </button>
        </section>
      </main>
    );
  }

  if (stage === "after") {
    return (
      <main className="training">
        <h1>Workout Complete</h1>

        <section className="workout-timer">
          <p>Training Time</p>
          <h1>{formatTime(seconds)}</h1>
        </section>

        <section className="photo-card">
          <Camera size={40} />

          <h2>Add Your Finishing Picture</h2>

          <p>Submitting your picture will log your workout.</p>

          <PhotoUpload
            onChange={(e) => uploadPhoto(e, setAfterPhoto)}
          />

          {photoLoading && (
            <p role="status">Processing picture...</p>
          )}

          {photoError && <p role="alert">{photoError}</p>}

          {afterPhoto && (
            <img
              className="training-photo"
              src={afterPhoto}
              alt="After training"
            />
          )}

          <h3>Session Notes</h3>

          <textarea
            placeholder="How did today's training go?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button
            className="workout-button"
            disabled={!afterPhoto || photoLoading}
            onClick={finishWorkout}
          >
            SUBMIT & LOG WORKOUT
          </button>

          <button
            className="secondary-button"
            disabled={photoLoading}
            onClick={() => setStage("active")}
          >
            Return to Workout
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="training">
      <h1>
        {buildingSession ? "Build Your Session" : "Drill Library"}
      </h1>

      {buildingSession && (
        <p>Select the drills you want to work on today.</p>
      )}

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
        {filteredDrills.map((drill) => {
          const selected = selectedDrills.some(
            (item) => item.id === drill.id
          );

          const completed = sessions.filter((session) =>
            session.drills.some((item) => item.id === drill.id)
          ).length;

          return (
            <article className="drill-card" key={drill.id}>
              <CirclePlay size={36} className="drill-preview" />

              <h2>{drill.name}</h2>
              <p>{drill.skill}</p>
              <span>Completed {completed} times</span>

              {buildingSession && (
                <button
                  className={`select-drill ${selected ? "chosen" : ""}`}
                  onClick={() =>
                    selected
                      ? removeDrill(drill.id)
                      : addDrill(drill)
                  }
                >
                  {selected ? <Check size={18} /> : <Plus size={18} />}
                  {selected ? "Added" : "Add Drill"}
                </button>
              )}
            </article>
          );
        })}

        {filteredDrills.length === 0 && (
          <p>No drills found.</p>
        )}
      </div>

      {buildingSession && (
        <section className="session-builder">
          <h2>Your Workout</h2>
          <p>{selectedDrills.length} drills selected</p>

          {selectedDrills.map((drill) => {
            const config = getSettings(drill);

            return (
              <div className="selected-drill" key={drill.id}>
                <div className="selected-drill-header">
                  <h3>{drill.name}</h3>

                  <button onClick={() => removeDrill(drill.id)}>
                    Remove
                  </button>
                </div>

                <div className="drill-settings">
                  {[
                    ["Sets", "sets", 1, 50],
                    ["Reps per foot", "reps", 1, 200],
                    ["Seconds per rep", "repTime", 1, 600],
                    ["Rest between reps", "rest", 0, 600]
                  ].map(([label, field, min, max]) => (
                    <label key={field}>
                      {label}

                      <input
                        type="number"
                        min={min}
                        max={max}
                        value={config[field]}
                        onChange={(e) =>
                          updateSettings(
                            drill,
                            field,
                            Math.max(
                              min,
                              Math.min(max, Number(e.target.value))
                            )
                          )
                        }
                      />
                    </label>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="estimated-time">
            <Clock size={28} />

            <div>
              <p>Estimated Duration</p>
              <h2>{estimatedMinutes} minutes</h2>
            </div>
          </div>

          <p>Train at your own pace. This is only an estimate.</p>

          <button
            className="workout-button"
            disabled={selectedDrills.length === 0}
            onClick={() => {
              setPhotoError("");
              setStage("before");
            }}
          >
            START WORKOUT
          </button>
        </section>
      )}
    </main>
  );
}

export default Training;