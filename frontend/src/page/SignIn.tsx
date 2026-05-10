import {Compass, Users, Globe, Map } from "lucide-react";
import { useSignIn } from '@clerk/clerk-react';
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/adventure-hero.png";

const SignIn = () => {
  const { isLoaded, signIn } = useSignIn();

  const signInWithGoogle = () => {
    if (!isLoaded) return;
    toast.loading('Signing in...');
    return signIn.authenticateWithRedirect({
      strategy: 'oauth_google',
      redirectUrl: '/sso-callback',
      redirectUrlComplete: '/home',
    });
  };
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Left Panel - Login */}
      <div className="flex w-full flex-col justify-between bg-card px-8 py-8 lg:w-105 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white">
            <Compass className="w-6 h-6"/>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-foreground uppercase">Dhirender's Voyage</span>
        </div>

        {/* Login Content */}
        <div className="my-8 flex-1 flex flex-col justify-center">
          <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Begin Your Journey</h1>
          <p className="mt-2 text-muted-foreground">
            Experience the art of collaborative travel. Seamless, beautiful, and shared.
          </p>

          <Button
            variant="outline"
            onClick={signInWithGoogle}
            className="mt-8 w-full gap-3 rounded-2xl border-border py-7 text-foreground hover:bg-muted transition-all duration-300 hover:scale-[1.02]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            By continuing, you agree to Voyage's{" "}
            <a href="#" className="text-primary hover:underline">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">Privacy Policy</a>
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-1 text-sm text-muted-foreground/50">
          <p>© 2024 Voyage. Created with ❤️ by <a href="https://inapp.app/dhirender" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Dhirender Choudhary</a>.</p>
        </div>
      </div>

      {/* Right Panel - Dark with hero */}
      <div className="flex flex-1 flex-col bg-secondary p-6 lg:p-10">
        {/* Hero Image Card */}
        <div className="mx-auto w-full max-w-xl animate-fade-in">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img
              src={heroImage}
              alt="Luxury Expedition"
              className="h-64 w-full object-cover sm:h-72 lg:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary/80">Curated Experiences</p>
              <h3 className="mt-1 text-2xl font-bold text-white">The Great Unknown</h3>
            </div>
            <div className="absolute bottom-6 right-6 flex -space-x-3">
              <div className="h-10 w-10 rounded-full border-2 border-white/20 bg-muted-foreground" />
              <div className="h-10 w-10 rounded-full border-2 border-white/20 bg-muted" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-primary text-xs font-bold text-primary-foreground">
                +12
              </div>
            </div>
          </div>
        </div>

        {/* Feature Icons */}
        <div className="mt-12 flex justify-center gap-12" style={{ animationDelay: "0.2s" }}>
          {[
            { icon: Users, label: "Tribe" },
            { icon: Globe, label: "Explore" },
            { icon: Map, label: "Route" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-primary backdrop-blur-md">
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-white/60">{label}</span>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div className="mt-auto flex flex-col items-center pb-6 pt-10 text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl tracking-tight">
            Plan Together.
            <br />
            <span className="text-primary italic">Roam Further.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/40 leading-relaxed">
            The world is too big to explore alone. Coordinate every detail of your group expedition in one place.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold text-primary tracking-widest uppercase">Global Explorer Network</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;