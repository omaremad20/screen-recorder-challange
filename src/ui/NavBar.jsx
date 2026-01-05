import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function NavBar() {
  const [isMenu, setIsMenu] = useState(false);

  return (
    <div className="relative">
      <nav className="bg-linear-to-l z-10 fixed top-0 left-0 right-0 from-gray-800 via-gray-900 to-gray-950 p-5 border-b shadow border-b-gray-800/50 flex justify-between">
        <Link
          to={"/"}
          aria-label="Home"
          title="Home"
          className="text-xl text-gray-50 italic"
        >
          Screen Recorder
        </Link>

        <ul className=" items-center space-x-4 hidden sm:flex text-gray-100">
          <li>
            <Link
              aria-label="getting start"
              title="getting start"
              to={"/screen-recorder"}
              className="cursor-pointer"
            >
              Getting Start
            </Link>
          </li>
          <li className="cursor-pointer">Features</li>
          <li className="cursor-pointer">Contact Me</li>
        </ul>

        <button className="cursor-pointer sm:hidden block">
          <Menu
            className="text-gray-50"
            onClick={() => setIsMenu((prev) => (prev = !prev))}
          />
        </button>
      </nav>
      {isMenu && (
        <ul className="space-y-2 custom-anime fixed top-16.5 right-0 sm:hidden block left-0 z-50 bg-linear-to-r from-gray-900 py-5 mx-1 mt-1.5 rounded-lg to-gray-950 text-gray-200">
          <li className="w-full flex justify-center">
            <Link
              onClick={() => setIsMenu(false)}
              to={"/screen-recorder"}
              className="border cursor-pointer p-2 text-center rounded-md border-gray-700 w-11/12 mx-auto font-semibold"
            >
              Getting Start
            </Link>
          </li>
          <li className="w-full flex justify-center">
            <p
              onClick={() => setIsMenu(false)}
              className="border cursor-pointer p-2 text-center rounded-md border-gray-700 w-11/12 mx-auto font-semibold"
            >
              Features
            </p>
          </li>
          <li className="w-full flex justify-center">
            <p
              onClick={() => setIsMenu(false)}
              className="border cursor-pointer p-2 text-center rounded-md border-gray-700 w-11/12 mx-auto font-semibold"
            >
              Contact Me
            </p>
          </li>
        </ul>
      )}
    </div>
  );
}

export default NavBar;
