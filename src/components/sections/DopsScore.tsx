import { Zap, TrendingUp, Award, Flame } from "lucide-react";

const DopsScore = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-dops-orange/10 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative mx-auto w-fit">
              {/* Main score card */}
              <div className="glass-card rounded-3xl p-8 glow-orange">
                <div className="text-center mb-6">
                  <div className="text-sm text-muted-foreground mb-2">Your DOPS Score</div>
                  <div className="text-6xl sm:text-7xl font-black stat-counter">12,847</div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 rounded-xl bg-secondary/50">
                    <Flame className="w-5 h-5 text-dops-orange mx-auto mb-1" />
                    <div className="text-lg font-bold">23</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-secondary/50">
                    <TrendingUp className="w-5 h-5 text-dops-success mx-auto mb-1" />
                    <div className="text-lg font-bold">94%</div>
                    <div className="text-xs text-muted-foreground">Complete</div>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-secondary/50">
                    <Award className="w-5 h-5 text-dops-purple mx-auto mb-1" />
                    <div className="text-lg font-bold">#12</div>
                    <div className="text-xs text-muted-foreground">Rank</div>
                  </div>
                </div>

                {/* Level progress */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Level 24</span>
                    <span className="text-dops-orange font-medium">847/1000 XP</span>
                  </div>
                  <div className="h-3 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-dops-orange to-dops-orange-glow rounded-full pulse-glow" />
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 glass-card rounded-xl px-4 py-2 shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div className="text-xs font-semibold">Top Performer</div>
                    <div className="text-xs text-muted-foreground">This week</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 glass-card rounded-xl px-4 py-2 shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <div className="text-xs font-semibold">+2,450 DOPS</div>
                    <div className="text-xs text-muted-foreground">This month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm text-accent font-medium">The DOPS Score</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
              Your Score Reflects{" "}
              <span className="gradient-text-accent">Real Achievement</span>
            </h2>

            <p className="text-lg text-muted-foreground">
              Unlike meaningless social media metrics, your DOPS score represents actual completed tasks. 
              It's a measure of your productivity, consistency, and reliability.
            </p>

            {/* How you earn */}
            <div className="space-y-3">
              <h4 className="font-semibold">How you earn DOPS:</h4>
              <ul className="space-y-2">
                {[
                  { icon: "✅", text: "Complete a task", points: "+50-200" },
                  { icon: "🔥", text: "Maintain your streak", points: "+20/day" },
                  { icon: "⚡", text: "Complete before 50% time", points: "+50 bonus" },
                  { icon: "👥", text: "Friends complete predictions", points: "+10" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-sm">
                    <span className="text-lg">{item.icon}</span>
                    <span className="flex-1 text-muted-foreground">{item.text}</span>
                    <span className="text-dops-orange font-semibold">{item.points}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning */}
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <p className="text-sm">
                <span className="font-semibold text-destructive">⚠️ Warning:</span>{" "}
                <span className="text-muted-foreground">
                  Miss a deadline and lose DOPS. Your streak resets. Your friends are disappointed. 
                  Choose wisely what you commit to.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DopsScore;
