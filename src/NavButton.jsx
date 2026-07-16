import { NavLink } from "react-router";

function NavButton({ children, className = "", to }) {
  return (
    <NavLink
      to={to}
      className={`flex min-h-24 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-center text-lg font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300 ${className}`}
    >
      {children}
    </NavLink>
  );
}

export default NavButton;
