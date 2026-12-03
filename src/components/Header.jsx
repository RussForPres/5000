import { Medal } from "lucide-react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        5000
      </Link>

      <Link to="/progress" className="medal-button"
        aria-label="View achievements">
        <Medal size={28} />
      </Link>
    </header>
  );
}

export default Header;