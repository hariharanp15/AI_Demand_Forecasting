import { useState } from "react";
import API from "../api/axios";
import ForecastChart from "../components/ForecastChart";

const Forecast = () => {

  const [prediction, setPrediction] = useState(null);

  const handleForecast = async () => {

    try {

      const res = await API.post(
        "/forecast/predict/1"
      );

      setPrediction(res.data.predicted_sales);

    } catch (error) {

      alert("Forecast Failed");
    }
  };

  const chartData = [
    {
      name: "Forecast",
      forecast: prediction || 0,
    },
  ];

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        AI Forecast
      </h1>

      <button
        onClick={handleForecast}
        className="bg-green-600 text-white px-6 py-3 rounded"
      >
        Generate Forecast
      </button>

      {prediction && (

        <div className="mt-8 bg-white p-5 shadow rounded">

          <h2 className="text-2xl mb-5">
            Predicted Sales:
            {prediction}
          </h2>

          <ForecastChart data={chartData} />

        </div>
      )}

    </div>
  );
};

export default Forecast;