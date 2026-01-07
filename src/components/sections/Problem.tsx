import { Smartphone, Clock, Brain, TrendingDown } from "lucide-react";

const stats = [
  { value: "4.2", unit: "hrs", label: "Average daily screen time", icon: Smartphone },
  { value: "2,617", unit: "", label: "Taps on phone per day", icon: Clock },
  { value: "88", unit: "%", label: "Feel addicted to their phone", icon: Brain },
  { value: "47", unit: "%", label: "Try to limit usage but fail", icon: TrendingDown },
];

const Problem = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 mb-6">
            <span className="text-sm text-destructive font-medium">The Problem</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">
            We're <span className="text-destructive">Addicted</span> to{" "}
            <span className="relative inline-block">
              Cheap Dopamine
              <div className="absolute -inset-1 bg-destructive/10 -skew-y-2 -z-10 rounded" />
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Every scroll, every refresh, every notification gives us a tiny hit of dopamine. 
            But it leaves us feeling empty, unproductive, and anxious.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center group hover:border-destructive/30 transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-black mb-1">
                <span className="text-destructive">{stat.value}</span>
                <span className="text-muted-foreground text-lg">{stat.unit}</span>
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* The flip */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-dops-purple to-dops-orange flex items-center justify-center text-xl font-bold shadow-lg glow-purple">
            ↓
          </div>
          
          <div className="glass-card rounded-3xl p-8 lg:p-12 text-center gradient-border">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              What if you could{" "}
              <span className="gradient-text">earn</span> your dopamine?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              DOPS flips the script. Instead of getting rewarded for mindless scrolling, 
              you get rewarded for <strong className="text-foreground">actually doing things</strong>. 
              Declare. Do. Earn.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
