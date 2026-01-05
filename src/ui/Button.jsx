import { Link } from "react-router-dom";

const baseClassName = `bg-gray-700 border-0 hover:bg-gray-800 transition-colors ease-in-out cursor-pointer duration-300 text-white py-2 w-1/2 md:w-1/4 rounded-lg shadow text-center`;

function Button({
  type = "button",
  className,
  title,
  to,
  handleClick,
  content,
}) {
  if (type === "link")
    return (
      <Link
        to={to}
        aria-label={title}
        title={title}
        className={`${baseClassName} + ' ' + ${className || ""}`}
      >
        {content}
      </Link>
    );

  return (
    <button
      onClick={handleClick}
      aria-label={title}
      title={title}
      className={`${baseClassName} + ' ' + ${className || ""}`}
    >
      {content}
    </button>
  );
}

export default Button;
