import { NavLink } from "react-router";

function NavButton({ children, className = "", to }) {
  return (
    <NavLink
      to={to}
      className={`flex h-20 w-60 items-center justify-center rounded-lg border border-sky-600 bg-sky-500 font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-sky-600 dark:hover:bg-sky-500 ${className}`}
    >
      {children}
    </NavLink>
  );
}

export default NavButton;
