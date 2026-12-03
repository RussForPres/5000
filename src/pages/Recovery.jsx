import {
  Activity,
  Utensils,
  Moon,
  HeartPulse,
  Droplets
} from "lucide-react";
import "./Recovery.css";

function Recovery() {
  return (
    <main className="recovery">
      <h1>Recovery</h1>
      <p>Recovery is part of the work.</p>

      <div className="recovery-grid">

        <article className="recovery-card">
          <Activity size={36} />
          <h2>Stretching & Mobility</h2>
          <p>
            Improve flexibility, mobility and movement
            through recovery exercises.
          </p>
          <button>View Exercises</button>
        </article>

        <article className="recovery-card">
          <Utensils size={36} />
          <h2>Nutrition</h2>
          <p>
            Fuel your body before training and replenish
            it afterward.
          </p>
          <button>Explore Meals</button>
        </article>

        <article className="recovery-card">
          <Moon size={36} />
          <h2>Sleep</h2>
          <p>
            Give your body enough time to recover
            and prepare for your next session.
          </p>
          <button>Sleep Guide</button>
        </article>

        <article className="recovery-card">
          <HeartPulse size={36} />
          <h2>Rest Days</h2>
          <p>
            Manage fatigue and recover without
            overworking your body.
          </p>
          <button>Recovery Activities</button>
        </article>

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
        <h2>Recommended Meals</h2>
        <p>
          Discover meals to support your training
          and recovery.
        </p>

        <div className="meal-grid">
          <article className="meal-card">
            <h3>Pre-Training</h3>
            <p>Fuel your next session.</p>
          </article>

          <article className="meal-card">
            <h3>Post-Training</h3>
            <p>Replenish and recover.</p>
          </article>

          <article className="meal-card">
            <h3>Rest Day</h3>
            <p>Support your body's recovery.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Recovery;