import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, Bell } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const CTA = () => {
  const [email, setEmail] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showWebhookInput, setShowWebhookInput] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    if (!webhookUrl) {
      setShowWebhookInput(true);
      toast({
        title: "Webhook URL Required",
        description: "Please enter your Zapier webhook URL to save emails",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          email,
          timestamp: new Date().toISOString(),
          source: "DOPS Landing Page",
        }),
      });

      setIsSubmitted(true);
      toast({
        title: "Success!",
        description: "You've been added to the waitlist.",
      });
    } catch (error) {
      console.error("Error submitting to webhook:", error);
      toast({
        title: "Error",
        description: "Failed to submit. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-dops-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-dops-orange/15 rounded-full blur-3xl" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 lg:p-16 text-center gradient-border glow-purple">
            {!isSubmitted ? (
              <>
                {/* Icon */}
                <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-dops-purple to-dops-orange flex items-center justify-center shadow-lg glow-purple">
                  <Zap className="w-10 h-10 text-primary-foreground" />
                </div>

                {/* Headline */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6">
                  Ready to <span className="gradient-text">Stop Scrolling</span>
                  <br />
                  and <span className="gradient-text-accent">Start Doing</span>?
                </h2>

                <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                  Join 10,000+ people who are reclaiming their time and earning their dopamine. 
                  Be first to get access when we launch.
                </p>

                {/* Email form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto mb-6 px-2">
                  <div className="flex flex-col gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={{ minHeight: '56px' }}
                      className="w-full px-6 py-4 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-base"
                      required
                    />
                    <Button 
                      variant="hero" 
                      size="lg" 
                      type="submit" 
                      className="group w-full h-14" 
                      disabled={isLoading}
                    >
                      {isLoading ? "Submitting..." : "Join Waitlist"}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                  {showWebhookInput && (
                    <input
                      type="url"
                      placeholder="Enter your Zapier webhook URL"
                      value={webhookUrl}
                      onChange={(e) => setWebhookUrl(e.target.value)}
                      style={{ minHeight: '48px' }}
                      className="w-full px-6 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm"
                    />
                  )}
                </form>

                {/* Trust badges */}
                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    <span>Early access priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🎁</span>
                    <span>Founding member perks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🔒</span>
                    <span>No spam, ever</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Success state */}
                <div className="text-6xl mb-6">🎉</div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                  You're on the list!
                </h3>
                <p className="text-muted-foreground mb-6">
                  We'll email you at <span className="text-foreground font-medium">{email}</span> when DOPS is ready.
                  <br />Get ready to earn your dopamine the right way.
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dops-success/10 border border-dops-success/20">
                  <span className="w-2 h-2 rounded-full bg-dops-success" />
                  <span className="text-sm text-dops-success font-medium">Spot #10,847 secured</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
