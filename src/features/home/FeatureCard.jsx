function FeatureCard({ feature }) {
  return (
    <li className="py-3 px-2 rounded-md shadow border border-transparent flex flex-col justify-center items-center space-y-2 bg-gray-900">
      <span>{feature.icon}</span>
      <div className="flex justify-center items-center flex-col space-y-1">
        <p className="text-gray-50 font-semibold text-sm text-center capitalize">
          {feature.title}
        </p>
        <span className="text-center text-xs text-gray-300 font-medium capitalize">
          {feature.describtion}
        </span>
      </div>
    </li>
  );
}

export default FeatureCard;
