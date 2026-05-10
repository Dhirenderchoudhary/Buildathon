import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

// const navLinks = [];
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/20 backdrop-blur-2xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-8">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Compass className="h-6 w-6 text-primary" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-foreground uppercase font-outfit">
            Dhirender's <span className="text-primary">Voyage</span>
          </span>
        </div>

        {/* <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link}
            </a>
          ))}
        </div> */}

        <div className="flex items-center gap-3">
            <Link to={"signin"}>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
            Log in
          </Button>
            </Link>
            <Link to={"signin"}>
          <Button variant="hero" size="sm">
            Get Started
          </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
