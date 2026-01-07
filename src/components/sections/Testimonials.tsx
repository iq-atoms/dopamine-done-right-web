import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah K.",
    handle: "@sarahkfitness",
    avatar: "S",
    content: "I've tried every productivity app. DOPS is different because my friends actually see when I fail. That fear is powerful motivation 😅",
    role: "Fitness Coach",
    dopsScore: "8,420",
  },
  {
    name: "Marcus T.",
    handle: "@marcusdev",
    avatar: "M",
    content: "Went from doom-scrolling 4 hours a day to actually finishing my side projects. The public accountability is everything.",
    role: "Software Developer",
    dopsScore: "12,150",
  },
  {
    name: "Emma R.",
    handle: "@emma_studies",
    avatar: "E",
    content: "My study group all uses DOPS now. We can see who's actually putting in work. No more \"I studied\" lies 📚",
    role: "Med Student",
    dopsScore: "15,890",
  },
  {
    name: "Jake M.",
    handle: "@jakemartinez",
    avatar: "J",
    content: "The prediction feature is addictive. Betting against my procrastinator friends and being right hits different 😂",
    role: "Content Creator",
    dopsScore: "6,730",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-card/50 to-background">
      <div className="container px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dops-success/10 border border-dops-success/20 mb-6">
            <Star className="w-4 h-4 text-dops-success" />
            <span className="text-sm text-dops-success font-medium">What People Say</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">
            Join <span className="gradient-text">10,000+</span> Doers
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Real people. Real results. Real accountability.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.handle}
              className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-dops-purple to-dops-orange flex items-center justify-center text-lg font-bold">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.handle}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">DOPS Score</div>
                  <div className="text-sm font-bold text-dops-orange">{testimonial.dopsScore}</div>
                </div>
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-4">{testimonial.content}</p>

              {/* Footer */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="px-2 py-1 rounded-full bg-secondary">{testimonial.role}</span>
                <div className="flex gap-0.5 ml-auto">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3 h-3 fill-dops-warning text-dops-warning" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
