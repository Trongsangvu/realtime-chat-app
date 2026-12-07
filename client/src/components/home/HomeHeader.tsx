import { Link } from "react-router-dom";
import { routes } from "../../routes/paths";
import { Logo } from "../common/Logo";

export const HomeHeader = () => (
  <header className="flex items-center justify-between">
    <Link to={routes.home}><Logo /></Link>
    <nav className="flex gap-6 text-xs text-brand-600">
      <Link to={routes.howItWorks} className="hover:underline">How it works</Link>
      <Link to={routes.privacy} className="hover:underline">Privacy</Link>
    </nav>
  </header>
);
