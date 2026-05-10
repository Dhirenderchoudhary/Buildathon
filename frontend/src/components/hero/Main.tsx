import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import heroMockup from "@/assets/hero-mockup.png"
import { Link } from "react-router-dom"

const Main = () => {
  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-0 -right-24 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="container relative mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="max-w-2xl animate-fade-up">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-accent/50 px-5 py-2 text-sm font-semibold text-accent-foreground backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Next-Gen Travel Planning
            </div>
            <h1 className="mb-8 text-5xl leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Plan Trips <span className="text-gradient">Together</span>, <br />
              <span className="italic text-primary">Explore Further.</span>
            </h1>
            <p className="mb-10 text-xl leading-relaxed text-muted-foreground/80">
              The premier collaborative platform for modern expeditions, crafted by <span className="text-foreground font-bold border-b-2 border-primary/30">Dhirender Choudhary</span>. 
              Coordinate every detail—sync schedules, split costs, and roam the world with your tribe.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to={"signin"}>
                <Button variant="hero" size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform">
                  Start Planning <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:200ms]">
            <div className="animate-float relative z-10 overflow-hidden rounded-[2.5rem] border-4 border-white/50 bg-card shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] backdrop-blur-md">
              <img
                src={heroMockup}
                alt="Dhirender's Voyage App"
                className="w-full transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative Card Behind */}
            <div className="absolute -bottom-6 -right-6 -z-0 h-full w-full rounded-[2.5rem] border border-primary/10 bg-primary/5 blur-sm" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Main
