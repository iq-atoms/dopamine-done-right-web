import { 
  Target, 
  Camera, 
  Flame, 
  Users, 
  Eye, 
  Bell, 
  Skull,
  Trophy 
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Task Declaration",
    description: "Post tasks with deadlines. Make your intentions public and binding.",
    gradient: "from-dops-purple to-primary",
  },
  {
    icon: Camera,
    title: "Photo Proof",
    description: "No cheating. Upload evidence that you actually did the thing.",
    gradient: "from-dops-orange to-dops-warning",
  },
  {
    icon: Flame,
    title: "Streak System",
    description: "Build momentum. Maintain daily streaks and watch your DOPS score grow.",
    gradient: "from-dops-orange to-destructive",
  },
  {
    icon: Users,
    title: "Friends Feed",
    description: "See what your friends are working on. Get inspired or competitive.",
    gradient: "from-dops-purple to-dops-purple-glow",
  },
  {
    icon: Eye,
    title: "Predictions",
    description: "Friends can bet on whether you'll complete it. Stakes are real.",
    gradient: "from-dops-warning to-dops-orange",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Notifications at 2hr, 1hr, 30min, and 5min before your deadline.",
    gradient: "from-primary to-dops-purple",
  },
  {
    icon: Skull,
    title: "Public Shame",
    description: "Miss a deadline? Your friends get notified. The accountability is real.",
    gradient: "from-destructive to-dops-orange",
  },
  {
    icon: Trophy,
    title: "Leaderboards",
    description: "Compete with friends. Weekly and all-time rankings keep it spicy.",
    gradient: "from-dops-success to-dops-purple",
  },
];

const Features = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="container px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm text-accent font-medium">Features</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">
            Everything You Need to{" "}
            <span className="gradient-text-accent">Actually Do Things</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Built for accountability. Designed for action. Powered by peer pressure.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
