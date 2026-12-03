import {
  UserRound,
  Settings,
  Crown,
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";
import "./Account.css";

function Account() {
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
          <button className="edit-profile">
            Edit Profile
          </button>
        </div>
      </section>

      <section className="account-section">
        <h2>Training Preferences</h2>

        <button className="account-option">
          <SlidersHorizontal size={24} />
          <div>
            <h3>Training Profile</h3>
            <p>Position, skill level and training goals.</p>
          </div>
          <ChevronRight />
        </button>

        <button className="account-option">
          <SlidersHorizontal size={24} />
          <div>
            <h3>Training Resources</h3>
            <p>Available equipment, space and time.</p>
          </div>
          <ChevronRight />
        </button>
      </section>

      <section className="membership-card">
        <Crown size={36} />
        <h2>5000 Membership</h2>
        <p>Current plan: Free</p>

        <div className="membership-details">
          <h3>5000 Coach</h3>
          <h2>$1.99 / month</h2>
          <p>Personalized training plans</p>
          <p>AI-powered training guidance</p>
          <p>Adaptive weekly schedules</p>
          <p>Personalized recovery recommendations</p>

          <button disabled>Coming Soon</button>
        </div>
      </section>

      <section className="account-section">
        <h2>Settings</h2>

        <button className="account-option">
          <Settings size={24} />
          <div>
            <h3>Notifications</h3>
            <p>Training and recovery reminders.</p>
          </div>
          <ChevronRight />
        </button>

        <button className="account-option">
          <Settings size={24} />
          <div>
            <h3>Privacy</h3>
            <p>Manage your profile visibility.</p>
          </div>
          <ChevronRight />
        </button>
      </section>
    </main>
  );
}

export default Account;