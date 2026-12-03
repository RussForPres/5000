import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  HeartPulse
} from "lucide-react";
import "./Progress.css";

function Progress() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const monthName = new Date(year, month).toLocaleString(
    "default",
    { month: "long" }
  );

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  function changeMonth(direction) {
    const next = new Date(year, month + direction, 1);
    setMonth(next.getMonth());
    setYear(next.getFullYear());
    setSelectedDay(1);
  }

  return (
    <main className="progress">
      <h1>Your Progress</h1>

      <div className="progress-stats">
        <div className="stat-card">
          <p>Total Training</p>
          <h2>0 Hours</h2>
        </div>

        <div className="stat-card">
          <p>Completed Sessions</p>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <p>Current Streak</p>
          <h2>0 Days</h2>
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

            return (
              <button
                key={day}
                className={
                  selectedDay === day
                    ? "calendar-day selected"
                    : "calendar-day"
                }
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            );
          })}
        </div>

        <div className="calendar-legend">
          <span>🟢 Trained</span>
          <span>🔵 Rest Day</span>
          <span>🔴 Skipped</span>
        </div>
      </div>

      <section className="day-details">
        <h2>{monthName} {selectedDay}, {year}</h2>
        <p>No training recorded.</p>

        <div className="session-details">
          <h3>Session Details</h3>
          <p>Duration: —</p>
          <p>Skills practiced: —</p>
          <p>Completed drills: —</p>
          <p>Training photos: —</p>
          <p>Session notes: —</p>
        </div>
      </section>

      <section className="recovery-reminder">
        <HeartPulse size={30} />

        <div>
          <h3>Recovery Reminder</h3>
          <p>
            Remember to take rest days between demanding sessions.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Progress;