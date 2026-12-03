import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, Snowflake, Camera } from "lucide-react";
import { useTraining } from "../contexts/TrainingContext";
import PhotoUpload from "../components/PhotoUpload";

function Home() {
  const [stage, setStage] = useState("question");
  const [injuryDuration, setInjuryDuration] = useState(7);
  const [activity, setActivity] = useState("Still recovering");
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const {
    totalMinutes,
    streak,
    longestStreak,
    todayStatus,
    nextMilestone,
    recordRestDay,
    recordSkippedDay,
    recordStudyDay,
    injuryActive,
    injuryDays,
    injuryDaysRemaining,
    injuryProtectionExpired,
    todayCheckIn,
    startInjury,
    extendInjury,
    endInjury,
    recordRecoveryCheckIn
  } = useTraining();

  const totalHours = totalMinutes / 60;
  const percentage = (totalHours / 5000) * 100;

  const inputStyle = {
    width: "100%",
    padding: "14px",
    background: "#151916",
    color: "white",
    border: "1px solid #35483a",
    borderRadius: "10px",
    margin: "10px 0 20px",
    font: "inherit"
  };

  function getFlameColor() {
    if (injuryActive) return "#38bdf8";
    if (streak >= 365) return "#ffd700";
    if (streak >= 100) return "#a855f7";
    if (streak >= 50) return "#38bdf8";
    if (streak >= 15) return "#ff8c42";
    if (streak >= 5) return "#facc15";
    return "#46d369";
  }

  function uploadRecoveryPhoto(event) {
    const file = event.target.files[0];

    event.target.value = "";

    if (!file || photoLoading) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image.");
      return;
    }

    setPhotoLoading(true);
    setMessage("");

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

          setPhoto(canvas.toDataURL("image/jpeg", 0.7));
        } catch {
          setMessage("Unable to process this picture.");
        } finally {
          setPhotoLoading(false);
        }
      };

      image.onerror = () => {
        setMessage(
          "Unable to open this picture. Try a JPG or PNG image."
        );
        setPhotoLoading(false);
      };

      image.src = reader.result;
    };

    reader.onerror = () => {
      setMessage("Unable to read this picture.");
      setPhotoLoading(false);
    };

    reader.readAsDataURL(file);
  }

  function saveCheckIn() {
    if (photoLoading) return;

    if (
      recordRecoveryCheckIn(
        activity,
        notes,
        photo ?? todayCheckIn?.photo ?? null
      )
    ) {
      setMessage("Today's recovery check-in has been saved.");
      setNotes("");
      setPhoto(null);
    }
  }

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

            {injuryActive ? (
              <>
                <Snowflake size={40} color="#38bdf8" />

                <h1>RECOVERY MODE</h1>

                <p>
                  Day {injuryDays} of injury recovery.
                </p>

                <p>
                  {injuryDaysRemaining} days remaining
                  before your training lock can be removed.
                </p>

                {injuryProtectionExpired ? (
                  <p style={{ color: "#aaaaaa" }}>
                    Your streak protection has expired.
                    Your achievements and training hours
                    are still saved. Recover at your own pace.
                  </p>
                ) : (
                  <p style={{ color: "#38bdf8" }}>
                    Daily check-ins protect your streak
                    during the first 30 days.
                  </p>
                )}

                <h2>How are you doing today?</h2>

                {todayCheckIn && (
                  <p style={{ color: "#46d369" }}>
                    Today's check-in is complete.
                  </p>
                )}

                <label>
                  Recovery activity

                  <select
                    style={inputStyle}
                    value={activity}
                    onChange={(e) =>
                      setActivity(e.target.value)
                    }
                  >
                    <option>Still recovering</option>
                    <option>Completed rehabilitation</option>
                    <option>Studied soccer</option>
                    <option>Medical appointment</option>
                    <option>Complete rest</option>
                  </select>
                </label>

                <label>
                  Recovery notes (optional)

                  <textarea
                    style={inputStyle}
                    rows={4}
                    placeholder="How are you feeling today?"
                    value={notes}
                    onChange={(e) =>
                      setNotes(e.target.value)
                    }
                  />
                </label>

                <Camera size={25} color="#38bdf8" />

                <p>Add a recovery picture (optional)</p>

                <PhotoUpload
                  onChange={uploadRecoveryPhoto}
                />

                {photoLoading && (
                  <p role="status">
                    Processing picture...
                  </p>
                )}

                {(photo || todayCheckIn?.photo) && (
                  <img
                    src={photo || todayCheckIn.photo}
                    alt="Recovery check-in"
                    style={{
                      width: "100%",
                      maxHeight: "250px",
                      objectFit: "contain",
                      borderRadius: "12px",
                      marginBottom: "20px"
                    }}
                  />
                )}

                <button
                  className="start-button"
                  disabled={photoLoading}
                  onClick={saveCheckIn}
                >
                  {photoLoading
                    ? "LOADING PICTURE..."
                    : todayCheckIn
                    ? "UPDATE CHECK-IN"
                    : "LOG DAILY CHECK-IN"}
                </button>

                {message && <p role="status">{message}</p>}

                <div style={{ marginTop: "25px" }}>
                  <button
                    className="session-option"
                    onClick={() => navigate("/recovery")}
                  >
                    VIEW RECOVERY RESOURCES
                  </button>

                  <button
                    className="session-option"
                    onClick={() => {
                      extendInjury(7);
                      setMessage(
                        "Recovery extended by seven days."
                      );
                    }}
                  >
                    EXTEND RECOVERY BY 7 DAYS
                  </button>

                  {injuryDaysRemaining === 0 && (
                    <>
                      <p>
                        Only return to training when it is
                        safe for you to do so.
                      </p>

                      <button
                        className="start-button"
                        onClick={() => {
                          if (endInjury()) {
                            setStage("question");
                            setMessage("");
                            setPhoto(null);
                          }
                        }}
                      >
                        I'M READY TO RETURN
                      </button>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>

                {stage === "question" && (
                  <>
                    <h1>ARE YOU TRAINING TODAY?</h1>

                    {todayStatus === "trained" && (
                      <p>Today's training is already recorded.</p>
                    )}

                    {todayStatus === "rest" && (
                      <p>Today is a protected rest day.</p>
                    )}

                    {todayStatus === "study" && (
                      <p>Today's soccer study is recorded.</p>
                    )}

                    <div style={{
                      display: "flex",
                      gap: "20px"
                    }}>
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
                      onClick={() =>
                        navigate("/training", {
                          state: { buildingSession: true }
                        })
                      }
                    >
                      LET'S GET TO WORK
                    </button>
                  </>
                )}

                {stage === "no" && (
                  <>
                    <h1>WHY NOT?</h1>

                    {todayStatus !== "trained" && (
                      <button
                        className="session-option"
                        onClick={() => {
                          recordRestDay();
                          setStage("rest");
                        }}
                      >
                        REST DAY
                      </button>
                    )}

                    <button
                      className="session-option"
                      onClick={() => setStage("injury")}
                    >
                      I'M INJURED
                    </button>

                    {todayStatus !== "trained" && (
                      <>
                        <button
                          className="session-option"
                          onClick={() => setStage("study")}
                        >
                          SOCCER STUDY
                        </button>

                        <button
                          className="session-option"
                          onClick={() => setStage("confirm")}
                        >
                          SKIPPING TODAY
                        </button>
                      </>
                    )}
                  </>
                )}

                {stage === "injury" && (
                  <>
                    <h1>INJURY RECOVERY</h1>

                    <p>
                      How long do you expect to be
                      unable to train?
                    </p>

                    <label>
                      Recovery duration in days

                      <input
                        style={inputStyle}
                        type="number"
                        min="1"
                        max="365"
                        value={injuryDuration}
                        onChange={(e) =>
                          setInjuryDuration(
                            Number(e.target.value)
                          )
                        }
                      />
                    </label>

                    <p style={{ color: "#38bdf8" }}>
                      Physical training will be locked
                      for {injuryDuration} days.
                    </p>

                    <p>
                      Daily recovery check-ins can protect
                      your streak for up to 30 days.
                    </p>

                    <p>
                      Your recovery is more important
                      than your streak.
                    </p>

                    <button
                      className="start-button"
                      disabled={
                        !Number.isInteger(injuryDuration) ||
                        injuryDuration < 1 ||
                        injuryDuration > 365
                      }
                      onClick={() => {
                        startInjury(injuryDuration);
                        setMessage("");
                      }}
                    >
                      CONFIRM INJURY
                    </button>
                  </>
                )}

                {stage === "study" && (
                  <>
                    <h1>STUDY THE GAME.</h1>

                    <p>
                      Watch match footage, analyze players
                      or study soccer tactics.
                    </p>

                    <p>
                      Soccer study counts toward your streak,
                      but not your physical training hours.
                    </p>

                    <button
                      className="start-button"
                      onClick={() => {
                        recordStudyDay();
                        setStage("study-complete");
                      }}
                    >
                      LOG COMPLETED STUDY
                    </button>
                  </>
                )}

                {stage === "study-complete" && (
                  <>
                    <h1>KEEP LEARNING.</h1>
                    <p>Your soccer study has been recorded.</p>
                  </>
                )}

                {stage === "confirm" && (
                  <>
                    <h1>ARE YOU SURE?</h1>

                    <p>
                      Skipping today will reset your streak.
                    </p>

                    <p>
                      Your achievements and training hours
                      will remain saved.
                    </p>

                    <button
                      className="start-button"
                      onClick={() => {
                        recordSkippedDay();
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
                    <p>Tomorrow is another opportunity.</p>
                  </>
                )}

                {stage !== "question" && (
                  <button
                    style={{
                      display: "block",
                      background: "transparent",
                      border: "none",
                      color: "#aaaaaa",
                      marginTop: "20px"
                    }}
                    onClick={() => setStage("question")}
                  >
                    Back
                  </button>
                )}

              </>
            )}

          </div>

          <div style={{
            textAlign: "center",
            flex: "1 1 180px",
            padding: "20px"
          }}>

            {injuryActive ? (
              <Snowflake size={90} color="#38bdf8" />
            ) : (
              <Flame
                size={90}
                color={getFlameColor()}
                fill={getFlameColor()}
              />
            )}

            <div style={{
              fontSize: "100px",
              fontWeight: "900",
              lineHeight: "1.1",
              color: injuryActive ? "#38bdf8" : "white"
            }}>
              {streak}
            </div>

            <h2>
              {injuryActive
                ? injuryProtectionExpired
                  ? "RECOVERING"
                  : "INJURY MODE"
                : "DAY STREAK"}
            </h2>

            <p>Personal best: {longestStreak} days</p>
            <p>Next milestone: {nextMilestone} days</p>

          </div>
        </div>
      </div>

      <section className="road-to-5000">
        <h2>ROAD TO 5000</h2>

        <h3>{totalHours.toFixed(2)} / 5000 Hours</h3>

        <progress
          value={Math.min(totalHours, 5000)}
          max={5000}
        />

        <p>{percentage.toFixed(2)}% completed</p>
      </section>
    </main>
  );
}

export default Home;