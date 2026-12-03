import { createContext, useContext, useState, useEffect } from "react";

const TrainingContext = createContext();

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(key, amount) {
  const date = new Date(`${key}T12:00:00`);
  date.setDate(date.getDate() + amount);
  return dateKey(date);
}

function daysBetween(start, end) {
  return Math.round(
    (Date.parse(end) - Date.parse(start)) / 86400000
  );
}

const milestones = [
  5, 10, 15, 30, 50, 100, 200, 365, 500, 1000
];

export function TrainingProvider({ children }) {
  const [sessions, setSessions] = useState(() =>
    loadData("5000-sessions", [])
  );

  const [dayRecords, setDayRecords] = useState(() =>
    loadData("5000-day-records", {})
  );

  const [achievements, setAchievements] = useState(() =>
    loadData("5000-achievements", [])
  );

  const [longestStreak, setLongestStreak] = useState(() =>
    loadData("5000-longest-streak", 0)
  );

  const [injury, setInjury] = useState(() =>
    loadData("5000-injury", null)
  );

  const [recoveryCheckIns, setRecoveryCheckIns] = useState(() =>
    loadData("5000-recovery-checkins", [])
  );

  const [selectedDrills, setSelectedDrills] = useState([]);
  const [storageError, setStorageError] = useState("");
  const [today, setToday] = useState(dateKey());

  useEffect(() => {
    const timer = setInterval(() => {
      setToday(dateKey());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const injuryActive = injury !== null;

  const injuryDays = injuryActive
    ? Math.max(1, daysBetween(injury.startDate, today) + 1)
    : 0;

  const injuryDaysRemaining = injuryActive
    ? Math.max(0, daysBetween(today, injury.endDate))
    : 0;

  const injuryProtectionExpired =
    injuryActive && injuryDays > 30;

  const trainingLocked = injuryActive;

  const trainingDays = { ...dayRecords };

  recoveryCheckIns.forEach((checkIn) => {
    trainingDays[checkIn.date] = checkIn.protected
      ? "injured"
      : "injury-expired";
  });

  sessions.forEach((session) => {
    trainingDays[dateKey(new Date(session.date))] = "trained";
  });

  function calculateStreak() {
    if (injuryProtectionExpired) return 0;

    let count = 0;
    let day = today;

    if (!trainingDays[day]) {
      day = addDays(day, -1);
    }

    while (true) {
      const status = trainingDays[day];

      if (status === "trained" || status === "study") {
        count++;
      } else if (
        status !== "rest" &&
        status !== "injured"
      ) {
        break;
      }

      day = addDays(day, -1);
    }

    return count;
  }

  const streak = calculateStreak();

  const todayStatus = trainingDays[today] || null;

  const todayCheckIn = recoveryCheckIns.find(
    (checkIn) => checkIn.date === today
  );

  useEffect(() => {
    setLongestStreak((previous) =>
      Math.max(previous, streak)
    );

    setAchievements((previous) => {
      const earned = milestones.filter(
        (milestone) =>
          streak >= milestone && !previous.includes(milestone)
      );

      return earned.length
        ? [...previous, ...earned].sort((a, b) => a - b)
        : previous;
    });
  }, [streak]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "5000-sessions",
        JSON.stringify(sessions)
      );

      localStorage.setItem(
        "5000-day-records",
        JSON.stringify(dayRecords)
      );

      localStorage.setItem(
        "5000-achievements",
        JSON.stringify(achievements)
      );

      localStorage.setItem(
        "5000-longest-streak",
        JSON.stringify(longestStreak)
      );

      localStorage.setItem(
        "5000-injury",
        JSON.stringify(injury)
      );

      localStorage.setItem(
        "5000-recovery-checkins",
        JSON.stringify(recoveryCheckIns)
      );

      setStorageError("");
    } catch {
      setStorageError(
        "Browser storage is full or unavailable. Recent changes may not survive a refresh."
      );
    }
  }, [
    sessions,
    dayRecords,
    achievements,
    longestStreak,
    injury,
    recoveryCheckIns
  ]);

  function recordRestDay() {
    if (trainingLocked || todayStatus === "trained") return;

    setDayRecords((previous) => ({
      ...previous,
      [today]: "rest"
    }));
  }

  function recordSkippedDay() {
    if (trainingLocked || todayStatus === "trained") return;

    setDayRecords((previous) => ({
      ...previous,
      [today]: "skipped"
    }));
  }

  function recordStudyDay() {
    if (trainingLocked || todayStatus === "trained") return;

    setDayRecords((previous) => ({
      ...previous,
      [today]: "study"
    }));
  }

  function startInjury(days) {
    if (injuryActive) return false;

    const duration = Number(days);

    if (!Number.isInteger(duration) || duration < 1) {
      return false;
    }

    setInjury({
      id: crypto.randomUUID(),
      startDate: today,
      endDate: addDays(today, duration)
    });

    setSelectedDrills([]);

    return true;
  }

  function extendInjury(days) {
    if (!injuryActive) return false;

    const duration = Number(days);

    if (!Number.isInteger(duration) || duration < 1) {
      return false;
    }

    setInjury((previous) => ({
      ...previous,
      endDate: addDays(
        previous.endDate > today
          ? previous.endDate
          : today,
        duration
      )
    }));

    return true;
  }

  function recordRecoveryCheckIn(
    activity,
    notes = "",
    photo = null
  ) {
    if (!injuryActive) return false;

    const checkIn = {
      id: crypto.randomUUID(),
      injuryId: injury.id,
      date: today,
      activity,
      notes,
      photo,
      protected: !injuryProtectionExpired
    };

    setRecoveryCheckIns((previous) => [
      ...previous.filter((item) => item.date !== today),
      checkIn
    ]);

    setDayRecords((previous) => ({
      ...previous,
      [today]: injuryProtectionExpired
        ? "injury-expired"
        : "injured"
    }));

    return true;
  }

  function endInjury() {
    if (!injuryActive || injuryDaysRemaining > 0) {
      return false;
    }

    if (injuryProtectionExpired) {
      setDayRecords((previous) => ({
        ...previous,
        [today]: "injury-expired"
      }));
    }

    setInjury(null);

    return true;
  }

  function addDrill(drill) {
    if (trainingLocked) return;

    setSelectedDrills((previous) => {
      if (previous.some((item) => item.id === drill.id)) {
        return previous;
      }

      return [...previous, drill];
    });
  }

  function removeDrill(id) {
    setSelectedDrills((previous) =>
      previous.filter((drill) => drill.id !== id)
    );
  }

  function completeSession(duration, details = {}) {
    if (trainingLocked) return false;

    const session = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      duration,
      estimatedDuration: details.estimatedDuration ?? null,
      beforePhoto: details.beforePhoto ?? null,
      afterPhoto: details.afterPhoto ?? null,
      drills: details.drills ?? [...selectedDrills],
      notes: details.notes ?? ""
    };

    setSessions((previous) => [...previous, session]);

    setDayRecords((previous) => ({
      ...previous,
      [today]: "trained"
    }));

    setSelectedDrills([]);

    return true;
  }

  const totalMinutes = sessions.reduce(
    (total, session) => total + session.duration,
    0
  );

  const nextMilestone =
    milestones.find((milestone) => milestone > streak) ||
    (Math.floor(streak / 100) + 1) * 100;

  return (
    <TrainingContext.Provider
      value={{
        sessions,
        selectedDrills,
        addDrill,
        removeDrill,
        completeSession,
        totalMinutes,
        streak,
        longestStreak,
        todayStatus,
        trainingDays,
        achievements,
        milestones,
        nextMilestone,
        recordRestDay,
        recordSkippedDay,
        recordStudyDay,
        injury,
        injuryActive,
        injuryDays,
        injuryDaysRemaining,
        injuryProtectionExpired,
        trainingLocked,
        recoveryCheckIns,
        todayCheckIn,
        startInjury,
        extendInjury,
        endInjury,
        recordRecoveryCheckIn
      }}
    >
      {storageError && (
        <div
          role="alert"
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            left: "20px",
            background: "#402020",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            zIndex: 999
          }}
        >
          {storageError}
        </div>
      )}

      {children}
    </TrainingContext.Provider>
  );
}

export function useTraining() {
  return useContext(TrainingContext);
}