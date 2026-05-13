import { Link } from "react-router-dom";

const Sidebar = () => {

  return (

    <div className="w-64 min-h-screen bg-gray-900 text-white p-6">

      <h2 className="text-2xl font-bold mb-10 text-center">
        AI Forecast
      </h2>

      <ul className="space-y-5">

        <li>
          <Link
            to="/dashboard"
            className="block hover:bg-gray-700 p-3 rounded-lg transition"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/upload"
            className="block hover:bg-gray-700 p-3 rounded-lg transition"
          >
            Dataset Upload
          </Link>
        </li>

        <li>
          <Link
            to="/forecast"
            className="block hover:bg-gray-700 p-3 rounded-lg transition"
          >
            Forecast
          </Link>
        </li>

        <li>
          <Link
            to="/reports"
            className="block hover:bg-gray-700 p-3 rounded-lg transition"
          >
            Reports
          </Link>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;