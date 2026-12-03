import { Snowflake, HeartPulse, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTraining } from "../contexts/TrainingContext";

function TrainingLock({ children }) {
  const navigate = useNavigate();

  const {
    trainingLocked,
    injuryDays,
    injuryDaysRemaining,
    injuryProtectionExpired
  } = useTraining();

  if (!trainingLocked) {
    return children;
  }

  return (
    <main className="training">
      <section
        style={{
          background: "#151916",
          border: "1px solid #38bdf8",
          borderRadius: "20px",
          padding: "40px 25px",
          textAlign: "center"
        }}
      >
        <Snowflake size={75} color="#38bdf8" />

        <h1 style={{ marginTop: "25px" }}>
          RECOVERY MODE
        </h1>

        <Lock size={30} color="#aaaaaa" />

        <h2>Training Temporarily Locked</h2>

        <p>Day {injuryDays} of injury recovery.</p>

        <h1 style={{ color: "#38bdf8" }}>
          {injuryDaysRemaining} DAYS
        </h1>

        <p>
          {injuryDaysRemaining > 0
            ? "Remaining in your declared recovery period."
            : "Your declared recovery period has ended. Visit Home when you are ready to return."}
        </p>

        <p>
          {injuryProtectionExpired
            ? "Your streak protection has expired, but your previous progress remains saved."
            : "Keep your streak protected through daily recovery check-ins."}
        </p>

        <p>
          Your health is more important than your streak.
          Take the time you need.
        </p>

        <button
          className="workout-button"
          onClick={() => navigate("/")}
        >
          DAILY RECOVERY CHECK-IN
        </button>

        <button
          className="secondary-button"
          onClick={() => navigate("/recovery")}
        >
          <HeartPulse size={20} />
          {" "}VIEW RECOVERY RESOURCES
        </button>
      </section>
    </main>
  );
}

export default TrainingLock;