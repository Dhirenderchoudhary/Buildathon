import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import { ListChecks, Wallet, Folder, Compass, Map } from "lucide-react";

const navItems = [
  { name: "My Trips", path: "/home/my-trips", icon: Map },
  { name: "Checklists", path: "/home/checklists", icon: ListChecks },
  { name: "Budget", path: "/home/budget", icon: Wallet },
  { name: "Files", path: "/home/files", icon: Folder },
];

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate();
  return (
    <aside className="w-68 h-screen glass-dark flex flex-col justify-between p-6 border-r border-white/5 backdrop-blur-2xl">
      {/* TOP SECTION */}
      <div>
        <div 
          className="flex items-center gap-4 mb-10 cursor-pointer group px-2" 
          onClick={() => navigate("/home")}
        >
          <div className="bg-primary/20 p-2.5 rounded-xl group-hover:bg-primary/30 transition-colors">
            <Compass className="h-6 w-6 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase font-outfit">
            Dhirender's <span className="text-primary">Voyage</span>
          </span>
        </div>

        <nav className="flex flex-col gap-2.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                    isActive || (item.path === 'home/my-trips' && location.pathname === "/home")
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 font-bold scale-[1.02]"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  }`
                }  
              >
                <Icon size={20} className="group-hover:scale-110 transition-transform" />
                <span className="text-[15px]">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM SECTION */}
      <div className="space-y-6">
        <div className="px-2">
           <div className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1 font-bold">Project Owner</div>
           <div className="text-sm font-medium text-white/70 italic font-outfit">Dhirender Choudhary</div>
        </div>
        <div className="flex items-center justify-between pt-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <UserButton appearance={{ elements: { avatarBox: "h-10 w-10 border border-white/20" } }} />
            <span className="text-sm font-medium text-white/80">Account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}