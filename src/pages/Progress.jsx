import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Medal,
  Lock
} from "lucide-react";
import { useTraining } from "../contexts/TrainingContext";
import "./Progress.css";

function Progress() {
  const today = new Date();

  const {
    sessions,
    totalMinutes,
    streak,
    longestStreak,
    trainingDays,
    achievements,
    milestones,
    recoveryCheckIns
  } = useTraining();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const monthName = new Date(year, month).toLocaleString(
    "default",
    { month: "long" }
  );

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const colors = {
    trained: "#46d369",
    rest: "#38bdf8",
    skipped: "#ef4444",
    injured: "#eab308",
    "injury-expired": "#aaaaaa",
    study: "#a855f7"
  };

  const statusLabels = {
    trained: "Training",
    rest: "Rest Day",
    skipped: "Skipped",
    injured: "Injury Recovery",
    "injury-expired": "Extended Recovery",
    study: "Soccer Study"
  };

  function changeMonth(direction) {
    const next = new Date(year, month + direction, 1);

    setMonth(next.getMonth());
    setYear(next.getFullYear());
    setSelectedDay(1);
  }

  function getDateKey(day) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function getStatus(day) {
    return trainingDays[getDateKey(day)] || null;
  }

  function getSessions(day) {
    return sessions.filter((session) => {
      const date = new Date(session.date);

      return (
        date.getDate() === day &&
        date.getMonth() === month &&
        date.getFullYear() === year
      );
    });
  }

  function formatDuration(minutes) {
    const seconds = Math.round(minutes * 60);
    const hours = Math.floor(seconds / 3600);
    const remainingMinutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return `${hours}h ${remainingMinutes}m ${remainingSeconds}s`;
  }

  const selectedSessions = getSessions(selectedDay);
  const selectedStatus = getStatus(selectedDay);

  const selectedCheckIn = recoveryCheckIns.find(
    (checkIn) => checkIn.date === getDateKey(selectedDay)
  );

  const dailyMinutes = selectedSessions.reduce(
    (total, session) => total + session.duration,
    0
  );

  return (
    <main className="progress">
      <h1>Your Progress</h1>

      <div className="progress-stats">
        <div className="stat-card">
          <p>Total Training</p>
          <h2>{(totalMinutes / 60).toFixed(2)} Hours</h2>
        </div>

        <div className="stat-card">
          <p>Completed Sessions</p>
          <h2>{sessions.length}</h2>
        </div>

        <div className="stat-card">
          <p>Current Streak</p>
          <h2>{streak} Days</h2>
        </div>

        <div className="stat-card">
          <p>Longest Streak</p>
          <h2>{longestStreak} Days</h2>
        </div>
      </div>

      <div className="calendar-card">
        <div className="calendar-header">
          <button
            onClick={() => changeMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft />
          </button>

          <h2>{monthName} {year}</h2>

          <button
            onClick={() => changeMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div className="weekday" key={day}>
                {day}
              </div>
            )
          )}

          {Array.from({ length: firstDay }, (_, index) => (
            <div key={`empty-${index}`} />
          ))}

          {Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const status = getStatus(day);

            const minutes = getSessions(day).reduce(
              (total, session) => total + session.duration,
              0
            );

            return (
              <button
                key={day}
                aria-label={`${monthName} ${day}, ${statusLabels[status] || "No activity"}`}
                className={
                  selectedDay === day
                    ? "calendar-day selected"
                    : "calendar-day"
                }
                style={{
                  borderColor: colors[status],
                  borderWidth: status ? "2px" : undefined
                }}
                onClick={() => setSelectedDay(day)}
              >
                {day}

                {status && (
                  <span style={{
                    display: "block",
                    fontSize: "10px",
                    marginTop: "5px"
                  }}>
                    {status === "trained"
                      ? `${minutes.toFixed(1)} min`
                      : status === "rest"
                      ? "Rest"
                      : status === "study"
                      ? "Study"
                      : status === "skipped"
                      ? "Skip"
                      : "Injury"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="calendar-legend"
          style={{ flexWrap: "wrap" }}
        >
          {Object.entries(statusLabels).map(([status, label]) => (
            <span key={status}>
              <span style={{ color: colors[status] }}>●</span>
              {" "}{label}
            </span>
          ))}
        </div>
      </div>

      <section className="day-details">
        <h2>{monthName} {selectedDay}, {year}</h2>

        {selectedStatus && (
          <h3 style={{ color: colors[selectedStatus] }}>
            {statusLabels[selectedStatus]}
          </h3>
        )}

        {selectedStatus === "rest" && (
          <p>Protected rest day. No training hours added.</p>
        )}

        {selectedStatus === "skipped" && (
          <p>Training skipped.</p>
        )}

        {selectedStatus === "study" && (
          <p>
            Soccer study completed. Counts toward your
            streak but not your training hours.
          </p>
        )}

        {selectedCheckIn && (
          <div className="session-details">
            <HeartPulse size={30} color="#eab308" />

            <h3>Recovery Check-In</h3>

            <p>Activity: {selectedCheckIn.activity}</p>

            <p>
              Streak protection:{" "}
              {selectedCheckIn.protected
                ? "Protected"
                : "Protection expired"}
            </p>

            <p>No training hours added.</p>

            {selectedCheckIn.photo && (
              <img
                className="training-photo"
                src={selectedCheckIn.photo}
                alt="Recovery progress"
              />
            )}

            <h3>Recovery Notes</h3>

            <p>
              {selectedCheckIn.notes || "No notes added."}
            </p>
          </div>
        )}

        {!selectedStatus && selectedSessions.length === 0 && (
          <p>No activity recorded.</p>
        )}

        {selectedSessions.length > 0 && (
          <>
            <h3 style={{ color: "#46d369" }}>
              {formatDuration(dailyMinutes)}
            </h3>

            <p>{selectedSessions.length} completed sessions</p>

            {selectedSessions.map((session, index) => (
              <div className="session-details" key={session.id}>
                <h3>Workout {index + 1}</h3>

                <p>
                  Actual duration: {formatDuration(session.duration)}
                </p>

                <p>
                  Estimated duration: {session.estimatedDuration ?? "—"} minutes
                </p>

                <h3>Completed Exercises</h3>

                {session.drills.map((drill) => (
                  <div className="selected-drill" key={drill.id}>
                    <h3>{drill.name}</h3>

                    <p>{drill.skill}</p>

                    <p>
                      {drill.sets ?? "—"} sets · {drill.reps ?? "—"} reps per foot
                    </p>

                    <p>
                      {drill.rest ?? "—"} seconds rest between reps
                    </p>
                  </div>
                ))}

                <h3>Training Pictures</h3>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "15px"
                }}>
                  <div>
                    <p>Before</p>

                    {session.beforePhoto && (
                      <img
                        className="training-photo"
                        src={session.beforePhoto}
                        alt="Before training"
                      />
                    )}
                  </div>

                  <div>
                    <p>After</p>

                    {session.afterPhoto && (
                      <img
                        className="training-photo"
                        src={session.afterPhoto}
                        alt="After training"
                      />
                    )}
                  </div>
                </div>

                <h3>Session Notes</h3>

                <p>{session.notes || "No notes added."}</p>
              </div>
            ))}
          </>
        )}
      </section>

      <section className="day-details">
        <h2>Achievements</h2>

        <p>
          {achievements.length} of {milestones.length} milestones unlocked
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
          gap: "15px"
        }}>
          {milestones.map((milestone) => {
            const unlocked = achievements.includes(milestone);

            return (
              <div
                key={milestone}
                style={{
                  background: "#1d231f",
                  border: `1px solid ${unlocked ? "#46d369" : "#29332b"}`,
                  borderRadius: "14px",
                  padding: "20px 10px",
                  textAlign: "center",
                  opacity: unlocked ? 1 : 0.5
                }}
              >
                {unlocked ? (
                  <Medal size={40} color="#46d369" />
                ) : (
                  <Lock size={32} color="#777777" />
                )}

                <h3>{milestone} Days</h3>

                <p style={{ fontSize: "12px" }}>
                  {unlocked ? "Unlocked" : "Locked"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="recovery-reminder">
        <HeartPulse size={30} />

        <div>
          <h3>Recovery Reminder</h3>
          <p>
            Consistency includes taking care of your body.
            Recover when you need to.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Progress;