import FeatureCard from "./FeatureCard";
import { featuresData } from "./featuresData";

function Features() {
  return (
    <div
      id="features"
      className="bg-linear-to-tr from-gray-700 via-gray-800 to-gray-900 py-8 text-gray-100 space-y-5"
    >
      <h3 className="text-center text-3xl italic font-semibold">Features</h3>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-[95%] mx-auto">
        {featuresData.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </ul>
    </div>
  );
}

export default Features;
