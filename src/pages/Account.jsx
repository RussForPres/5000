import {
  UserRound,
  Settings,
  Crown,
  SlidersHorizontal,
  Mic,
  Brain,
  CalendarDays,
  ScanLine,
  Shirt,
  CirclePlay,
  Utensils,
  Users,
  Bell,
  Shield
} from "lucide-react";

import "./Account.css";

function Account() {
  const upcomingFeatures = [
    {
      icon: Mic,
      title: "AI Voice Coach",
      description:
        "Train with hands-free coaching, encouragement, countdowns and voice commands."
    },
    {
      icon: Brain,
      title: "Personalized AI Training",
      description:
        "Generate workouts based on your goals, equipment, available space and time."
    },
    {
      icon: CalendarDays,
      title: "Adaptive Training Plans",
      description:
        "Automatically adjust future workouts based on your previous training."
    },
    {
      icon: ScanLine,
      title: "AR Drill Setup",
      description:
        "Use your phone camera to visualize cone placement and drill layouts."
    },
    {
      icon: Shirt,
      title: "Player Customization",
      description:
        "Create and customize your own 3D player with unlockable clothing and accessories."
    },
    {
      icon: CirclePlay,
      title: "Interactive Drill Demonstrations",
      description:
        "Learn exercises through detailed visual demonstrations."
    },
    {
      icon: Utensils,
      title: "Personalized Nutrition",
      description:
        "Receive meal recommendations based on your training and dietary preferences."
    },
    {
      icon: Users,
      title: "Training Community",
      description:
        "Connect with other players and optionally share your training journey."
    },
    {
      icon: Bell,
      title: "Training Reminders",
      description:
        "Receive reminders for workouts, recovery and upcoming training sessions."
    }
  ];

  return (
    <main className="account">
      <h1>My Account</h1>

      <p>Manage your player and training experience.</p>

      <section className="player-profile">
        <div className="player-avatar">
          <UserRound size={70} />
        </div>

        <div>
          <h2>Your Player</h2>
          <p>Road to 5000</p>

          <button className="edit-profile" disabled>
            Customization Coming Soon
          </button>
        </div>
      </section>

      <section className="account-section">
        <h2>Training Preferences</h2>

        <div className="account-option">
          <SlidersHorizontal size={24} />

          <div>
            <h3>Training Profile</h3>
            <p>Position, skill level and training goals.</p>
            <p>Coming Soon</p>
          </div>
        </div>

        <div className="account-option">
          <SlidersHorizontal size={24} />

          <div>
            <h3>Training Resources</h3>
            <p>Available equipment, space and time.</p>
            <p>Coming Soon</p>
          </div>
        </div>
      </section>

      <section className="membership-card">
        <Crown size={36} />

        <h2>5000 Membership</h2>

        <p>Current plan: Free</p>

        <div className="membership-details">
          <h3>5000 Free</h3>

          <p>Manual workout builder</p>
          <p>Training and progress tracking</p>
          <p>Drill library</p>
          <p>Streaks and achievements</p>
          <p>Recovery resources</p>
          <p>Meal discovery</p>
        </div>

        <div className="membership-details">
          <h3>5000 Coach</h3>

          <h2>$1.99 / month</h2>

          <p>Everything included in the free plan</p>
          <p>Personalized AI training plans</p>
          <p>Hands-free AI voice coaching</p>
          <p>Adaptive weekly schedules</p>
          <p>Personalized recovery recommendations</p>

          <button disabled>Coming Soon</button>
        </div>
      </section>

      <section className="account-section">
        <h2>Coming Soon</h2>

        <p>
          The journey is just beginning.
          Explore what we have planned for 5000.
        </p>

        {upcomingFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              className="account-option"
              key={feature.title}
            >
              <Icon size={28} />

              <div style={{ flex: 1 }}>
                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span style={{
                  color: "#46d369",
                  fontSize: "12px",
                  fontWeight: "bold"
                }}>
                  COMING SOON
                </span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="account-section">
        <h2>Settings & Privacy</h2>

        <div className="account-option">
          <Shield size={24} />

          <div>
            <h3>Private by Default</h3>

            <p>
              Your training history and pictures are
              currently stored in your browser.
            </p>

            <p>
              They are not shared with other players.
            </p>
          </div>
        </div>

        <div className="account-option">
          <Settings size={24} />

          <div>
            <h3>Account Settings</h3>

            <p>
              Online accounts, cloud storage and
              additional privacy controls are coming soon.
            </p>
          </div>
        </div>
      </section>

      <section style={{
        textAlign: "center",
        padding: "30px 10px",
        color: "#777777"
      }}>
        <h2 style={{ color: "#46d369" }}>5000</h2>

        <p>Every hour counts.</p>
        <p>Version 1.0 — MVP</p>
      </section>
    </main>
  );
}

export default Account;