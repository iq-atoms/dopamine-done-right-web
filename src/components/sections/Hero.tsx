import { Button } from "@/components/ui/button";
import { Zap, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-dops-purple/20 rounded-full blur-3xl floating" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-dops-orange/15 rounded-full blur-3xl floating-delayed" />
      </div>

      <div className="container relative z-10 px-4 pt-20 pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 backdrop-blur-sm animate-slide-up">
              <span className="w-2 h-2 rounded-full bg-dops-success animate-pulse" />
              <span className="text-sm text-muted-foreground">Now in beta • Join 10k+ users</span>
            </div>

            {/* Main headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight animate-slide-up animate-delay-100">
              <span className="gradient-text">Dopamine</span> from{" "}
              <span className="relative">
                Doing
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 2 150 2 198 10" stroke="hsl(var(--dops-orange))" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
              <br />
              <span className="text-muted-foreground">Not Scrolling</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto lg:mx-0 animate-slide-up animate-delay-200">
              Stop doom-scrolling. Start doing. Declare tasks, complete them with proof, and earn your dopamine the right way.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animate-delay-300">
              <Button 
                variant="hero" 
                size="lg" 
                className="group"
                onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Zap className="w-5 h-5" />
                Join the Waitlist
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button 
                variant="glass" 
                size="lg"
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See How It Works
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 justify-center lg:justify-start pt-4 animate-slide-up animate-delay-400">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-dops-purple to-dops-orange border-2 border-background flex items-center justify-center text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-foreground">10,000+</span>
                <span className="text-muted-foreground"> already waiting</span>
              </div>
            </div>
          </div>

          {/* Right content - Phone mockup */}
          <div className="flex-1 relative animate-scale-in animate-delay-200">
            <div className="relative mx-auto w-[280px] sm:w-[320px]">
              {/* Phone frame */}
              <div className="relative z-10 bg-card rounded-[3rem] p-3 shadow-2xl glow-purple">
                <div className="bg-background rounded-[2.5rem] overflow-hidden">
                  {/* Notch */}
                  <div className="flex justify-center pt-3 pb-2 bg-card/50">
                    <div className="w-24 h-6 bg-background rounded-full" />
                  </div>
                  
                  {/* App content */}
                  <div className="px-4 pb-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between py-2">
                      <div className="text-lg font-black gradient-text">DOPS</div>
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-dops-orange/20">
                        <Zap className="w-4 h-4 text-dops-orange" />
                        <span className="text-sm font-bold text-dops-orange">2,450</span>
                      </div>
                    </div>

                    {/* Active task */}
                    <div className="glass-card rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-dops-purple/20 flex items-center justify-center text-xs">
                          🏋️
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold">Hit the gym</div>
                          <div className="text-xs text-muted-foreground">2hr 15min left</div>
                        </div>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-dops-purple to-dops-orange rounded-full" />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="accent" size="sm" className="flex-1 text-xs">
                          Upload Proof 📸
                        </Button>
                      </div>
                    </div>

                    {/* Completed task */}
                    <div className="glass-card rounded-2xl p-4 opacity-80">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-dops-success/20 flex items-center justify-center text-xs">
                          ✅
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold line-through">Study 2 hours</div>
                          <div className="text-xs text-dops-success">+150 DOPS earned</div>
                        </div>
                      </div>
                    </div>

                    {/* Friend activity */}
                    <div className="text-xs text-muted-foreground">Friends doing:</div>
                    <div className="flex gap-2">
                      <div className="px-3 py-1.5 rounded-full bg-secondary text-xs">🧘 Yoga</div>
                      <div className="px-3 py-1.5 rounded-full bg-secondary text-xs">📚 Reading</div>
                      <div className="px-3 py-1.5 rounded-full bg-secondary text-xs">🏃 Run</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating notifications */}
              <div className="absolute -right-4 top-32 glass-card rounded-xl p-3 shadow-lg animate-slide-up animate-delay-500 z-20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-dops-orange/20 flex items-center justify-center">
                    🔥
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold">7 day streak!</div>
                    <div className="text-muted-foreground">Keep it going</div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 bottom-32 glass-card rounded-xl p-3 shadow-lg animate-slide-up animate-delay-400 z-20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-dops-purple/20 flex items-center justify-center">
                    👀
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold">3 friends watching</div>
                    <div className="text-muted-foreground">Don't let them down</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <span className="text-xs">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
