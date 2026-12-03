import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame } from "lucide-react";

function Home() {
  const [stage, setStage] = useState("question");
  const [streak, setStreak] = useState(0);
  const navigate = useNavigate();

  const milestones = [5, 10, 15, 30, 50, 100, 200, 365, 500];
  const nextMilestone =
    milestones.find((mark) => mark > streak) ||
    (Math.floor(streak / 100) + 1) * 100;

  return (
    <main className="home">
      <div className="home-hero">
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "30px",
          width: "100%"
        }}>

          <div style={{ flex: "1 1 280px" }}>

            {stage === "question" && (
              <>
                <h1>ARE YOU TRAINING TODAY?</h1>

                <div style={{ display: "flex", gap: "20px" }}>
                  <button
                    className="start-button"
                    onClick={() => setStage("yes")}
                  >
                    YES
                  </button>

                  <button
                    className="start-button"
                    onClick={() => setStage("no")}
                  >
                    NO
                  </button>
                </div>
              </>
            )}

            {stage === "yes" && (
              <>
                <h1>ARE YOU TRAINING TODAY?</h1>

                <button
                  className="start-button"
                  onClick={() => navigate("/training")}
                >
                  LET'S GET TO WORK
                </button>
              </>
            )}

            {stage === "no" && (
              <>
                <h1>WHY NOT?</h1>
                <h2>Is today a rest day?</h2>

                <button
                  className="session-option"
                  onClick={() => setStage("rest")}
                >
                  YES, REST DAY
                </button>

                <button
                  className="session-option"
                  onClick={() => setStage("confirm")}
                >
                  NO, SKIPPING TODAY
                </button>
              </>
            )}

            {stage === "confirm" && (
              <>
                <h1>ARE YOU SURE?</h1>
                <p>Skipping today will reset your streak.</p>

                <button
                  className="start-button"
                  onClick={() => {
                    setStreak(0);
                    setStage("skip");
                  }}
                >
                  CONFIRM
                </button>
              </>
            )}

            {stage === "rest" && (
              <>
                <h1>RECOVERY DAY</h1>
                <p>Your streak is protected.</p>

                <button
                  className="start-button"
                  onClick={() => navigate("/recovery")}
                >
                  VIEW RECOVERY
                </button>
              </>
            )}

            {stage === "skip" && (
              <>
                <h1>SEE YOU TOMORROW.</h1>
                <p>Your streak has been reset.</p>
              </>
            )}

            {stage !== "question" && (
              <button onClick={() => setStage("question")}>
                Back
              </button>
            )}

          </div>

          <div style={{
            textAlign: "center",
            flex: "1 1 180px",
            padding: "20px"
          }}>
            <Flame size={90} color="#46d369" />

            <div style={{
              fontSize: "100px",
              fontWeight: "900",
              lineHeight: "1.1"
            }}>
              {streak}
            </div>

            <h2>DAY STREAK</h2>

            <p>Next milestone: {nextMilestone} days</p>
          </div>

        </div>
      </div>

      <section className="road-to-5000">
        <h2>ROAD TO 5000</h2>
        <h3>0 / 5000 Hours</h3>
        <progress value={0} max={5000} />
        <p>0% completed</p>
      </section>
    </main>
  );
}

export default Home;