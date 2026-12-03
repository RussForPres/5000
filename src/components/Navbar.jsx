import { NavLink } from "react-router-dom";
import {
  House,
  Footprints,
  ChartNoAxesColumn,
  HeartPulse,
  UserRound
} from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>
        <House size={22} />
        <span>Home</span>
      </NavLink>

      <NavLink to="/training">
        <Footprints size={22} />
        <span>Drills</span>
      </NavLink>

      <NavLink to="/progress">
        <ChartNoAxesColumn size={22} />
        <span>Progress</span>
      </NavLink>

      <NavLink to="/recovery">
        <HeartPulse size={22} />
        <span>Recovery</span>
      </NavLink>

      <NavLink to="/account">
        <UserRound size={22} />
        <span>Account</span>
      </NavLink>
    </nav>
  );
}

export default Navbar;