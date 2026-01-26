import { MessageSquare, Clock, Camera, Trophy } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Declare",
    description: "Post a task you commit to complete. Your friends will see it.",
    example: '"Going to study for 2 hours"',
    color: "dops-purple",
  },
  {
    number: "02",
    icon: Clock,
    title: "Set Deadline",
    description: "Add a time limit. The clock starts ticking, and everyone's watching.",
    example: "2hr 30min countdown",
    color: "dops-warning",
  },
  {
    number: "03",
    icon: Camera,
    title: "Complete & Prove",
    description: "Do the thing. Upload photo proof before time runs out.",
    example: "📸 Selfie at library",
    color: "dops-orange",
  },
  {
    number: "04",
    icon: Trophy,
    title: "Earn DOPS",
    description: "Get points, maintain your streak, and earn bragging rights.",
    example: "+150 DOPS 🔥",
    color: "dops-success",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-1/2 h-96 bg-dops-purple/5 blur-3xl rounded-full" />
        <div className="absolute top-1/3 right-0 w-1/3 h-64 bg-dops-orange/5 blur-3xl rounded-full" />
      </div>

      <div className="container px-4 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm text-primary font-medium">How It Works</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">
            Four Steps to{" "}
            <span className="gradient-text">Real Achievement</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            No complex setup. No BS. Just declare what you'll do, then do it.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-border via-primary/30 to-border z-0" />
              )}
              
              <div className="glass-card rounded-2xl p-6 h-full relative z-10 hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                {/* Number badge */}
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-dops-purple to-dops-orange flex items-center justify-center text-sm font-bold shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-${step.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <step.icon className={`w-7 h-7 text-${step.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{step.description}</p>

                {/* Example */}
                <div className="px-3 py-2 rounded-lg bg-secondary/50 text-xs text-muted-foreground italic">
                  {step.example}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-2">Miss your deadline?</p>
          <p className="text-lg font-semibold">
            <span className="text-destructive">Everyone gets notified.</span>{" "}
            <span className="text-muted-foreground">That's the point. 😬</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
