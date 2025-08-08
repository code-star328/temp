import Navigation from "@/components/Navigation";
import { FeaturesSection } from "@/components/FeaturesSection";

const Features = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <div className="pt-2">
        <FeaturesSection />
      </div>
    </div>
  );
};

export default Features;