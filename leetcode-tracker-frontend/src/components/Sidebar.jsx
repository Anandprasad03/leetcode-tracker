import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Code2, BookText, LogOut } from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Questions", path: "/questions", icon: Code2 },
    { name: "My Notes", path: "/notes", icon: BookText },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#111111] border-r border-zinc-800 p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-purple-600 p-2 rounded-lg">
          <Code2 size={22} />
        </div>
        <h1 className="text-xl font-bold text-white">
          LeetTracker
        </h1>
      </div>

      <p className="text-xs text-zinc-500 uppercase mb-4">
        Menu
      </p>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-purple-600/15 text-purple-400"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {link.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-zinc-400 hover:text-red-400 transition px-4 py-3"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;