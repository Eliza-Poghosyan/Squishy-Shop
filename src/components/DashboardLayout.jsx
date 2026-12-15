import { NavLink, Outlet, useLocation } from "react-router";
function DashboardLayout(){

  const location = useLocation();
  console.log(location);

  const getLinkClass = ({ isActive }) =>
        `block rounded-lg px-4 py-2 transition-colors ${
          isActive
            ? "bg-rose-400 font-semibold text-white"
            : "text-teal-950 hover:bg-rose-200 hover:text-teal-950 "
        }`;


  return(
      <div className="min-h-screen">
        <div className="mx-auto grid max-w-6xl gap-4 p-4 md:gap-6 md:p-6 md:grid-cols-[220px_1fr]">
          <aside className="rounded-xl bg-white p-4 shadow-sm">
          <nav className="flex flex-row flex-wrap gap-2 md:flex-col">
            <NavLink
              to="/dashboard"
              end
              className={getLinkClass}
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/dashboard/profile"
              className={getLinkClass}
            >
              Profile
            </NavLink>

            <NavLink
              to="/dashboard/settings"
              className={getLinkClass}
            >
              Settings
            </NavLink>
          </nav>
          </aside>
          <main>
            <Outlet />
          </main>
      </div>
      </div>
  )
}
export default DashboardLayout;
