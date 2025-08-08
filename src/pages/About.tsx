import Navigation from "@/components/Navigation";
import sipstaLogo from "@/assets/sipsta-logo.png";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-20">
        <div className="container mx-auto px-6 py-16 max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 text-black">
            About Sipsta
          </h1>
          <p className="text-2xl md:text-3xl text-center mb-16 text-primary font-semibold">
            Redefining Clean Water for Everyone
          </p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <div className="story-highlight">
              <p className="text-xl text-foreground leading-relaxed font-medium">
                We started Sipsta with a simple but powerful mission: to make clean, safe water available to everyone — no matter where they are.
              </p>
            </div>

            <div className="section-divider"></div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                The Problem We Couldn't Ignore
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Traditional water bottles let us down in ways we never expected. Bacteria lingered in hidden corners. Microplastics contaminated what we thought was pure water. Poor filtering systems left behind tastes, odors, and contaminants that shouldn't be there. We watched friends and family unknowingly drink from bottles that looked clean but harbored invisible threats to their health.
              </p>
            </div>

            <div className="section-divider"></div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-primary mt-12 mb-6">
                Our Personal Wake-Up Call
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                The turning point came when we realized how global water quality issues were affecting people we cared about — from travelers getting sick from questionable water sources to children in our own communities dealing with contaminated supplies. We knew our families deserved better. Everyone's family deserved better.
              </p>
            </div>

            <div className="section-divider"></div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                Innovation Meets Purpose
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                That's when we combined cutting-edge technology with thoughtful design to create something revolutionary: a smart water bottle that doesn't just store water — it actively purifies and cleans itself. Using advanced UV-C purification technology, Sipsta eliminates 99.9% of harmful bacteria and viruses while keeping your bottle fresh and odor-free.
              </p>
            </div>

            <div className="section-divider"></div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-primary mt-12 mb-6">
                Our Vision for Tomorrow
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                This isn't just a bottle. It's a step toward a healthier, more sustainable future where clean water isn't a luxury — it's a guarantee. Every sip from Sipsta represents our commitment to your health, environmental responsibility, and the belief that everyone deserves access to pure, safe water.
              </p>
              <div className="story-highlight mt-8">
                <p className="text-xl font-semibold text-foreground">
                  At Sipsta, we're not just changing how you drink water. We're changing how the world thinks about water safety, one bottle at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;