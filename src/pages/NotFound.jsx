import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>You're off the pitch.</h2>
      <p>This page doesn't exist.</p>
      <Link to="/">Return Home</Link>
    </main>
  );
}

export default NotFound;