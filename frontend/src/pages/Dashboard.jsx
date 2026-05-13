import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SalesChart from "../components/SalesChart";

const Dashboard = () => {
  const salesData = [
    { month: "Jan", sales: 400 },
    { month: "Feb", sales: 700 },
    { month: "Mar", sales: 900 },
    { month: "Apr", sales: 1200 },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="p-8 w-full">
          <header className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
              Dashboard Analytics
            </h1>
            <p className="text-slate-500">Welcome back! Here is what's happening today.</p>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Sales" value="₹1,20,000" color="text-blue-600" />
            <StatCard title="Forecast Accuracy" value="92%" color="text-emerald-600" />
            <StatCard title="Top Product" value="Laptop" color="text-purple-600" />
            <StatCard title="Predictions" value="3500" color="text-orange-600" />
          </div>

          {/* Chart Section */}
          <div className="bg-white p-6 shadow-sm border border-slate-200 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                Monthly Sales Trends
              </h2>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-blue-100 text-blue-800">
                Live Data
              </span>
            </div>
            
            <div className="h-80 w-full">
               <SalesChart data={salesData} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

/* Helper component for the Metric Cards */
const StatCard = ({ title, value, color }) => (
  <div className="bg-white p-6 shadow-sm border border-slate-100 rounded-xl hover:shadow-md transition-shadow duration-200">
    <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
      {title}
    </h2>
    <p className={`text-3xl font-bold ${color}`}>
      {value}
    </p>
  </div>
);

export default Dashboard;